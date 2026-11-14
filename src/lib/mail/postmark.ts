import https from "https";

export type PostmarkEmail = {
  From: string;
  To: string;
  Subject: string;
  TextBody: string;
  HtmlBody?: string;
  ReplyTo?: string;
};

export type PostmarkResult = { messageId?: string };
export type DeliveryOutcome = "rejected" | "uncertain" | "not_sent";

export class PostmarkDeliveryError extends Error {
  constructor(
    public readonly code: "configuration" | "timeout" | "network" | "response_aborted" | "provider_rejected" | "response_too_large" | "request_setup",
    public readonly outcome: DeliveryOutcome,
    public readonly statusCode?: number,
  ) {
    super(`Postmark delivery ${code}`);
    this.name = "PostmarkDeliveryError";
  }
}

// Absolute deadline, including connection establishment and response reading.
export const POSTMARK_TIMEOUT_MS = 10_000;
const MAX_RESPONSE_BYTES = 64 * 1024;

export async function sendPostmarkEmail(payload: PostmarkEmail): Promise<PostmarkResult> {
  const token = process.env.POSTMARK_SERVER_TOKEN;
  if (!token?.trim()) throw new PostmarkDeliveryError("configuration", "not_sent");

  return new Promise<PostmarkResult>((resolve, reject) => {
    let settled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const finish = (error?: PostmarkDeliveryError, result: PostmarkResult = {}) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (error) reject(error);
      else resolve(result);
    };

    try {
      const req = https.request(
        {
          hostname: "api.postmarkapp.com",
          path: "/email",
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Postmark-Server-Token": token,
          },
        },
        (res) => {
          let data = "";
          let bytes = 0;
          res.on("data", (chunk: Buffer) => {
            if (settled) return;
            bytes += Buffer.byteLength(chunk);
            if (bytes > MAX_RESPONSE_BYTES) {
              const error = new PostmarkDeliveryError("response_too_large", "uncertain");
              finish(error);
              req.destroy(error);
              return;
            }
            data += chunk.toString();
          });
          res.on("aborted", () => {
            const error = new PostmarkDeliveryError("response_aborted", "uncertain");
            finish(error);
            req.destroy(error);
          });
          res.on("error", () => {
            const error = new PostmarkDeliveryError("network", "uncertain");
            finish(error);
            req.destroy(error);
          });
          res.on("end", () => {
            if (settled) return;
            const status = res.statusCode;
            if (!status || status < 200 || status >= 300) {
              finish(new PostmarkDeliveryError("provider_rejected", status && status < 500 ? "rejected" : "uncertain", status));
              return;
            }
            // Preserve HTTP-success semantics, retaining only safe correlation metadata.
            let messageId: string | undefined;
            try {
              const response = JSON.parse(data);
              if (typeof response?.MessageID === "string" && /^[0-9a-f-]{36}$/i.test(response.MessageID)) {
                messageId = response.MessageID;
              }
            } catch {
              // HTTP acceptance can still be recorded without a provider message ID.
            }
            finish(undefined, { messageId });
          });
        },
      );
      req.on("error", (error) => {
        finish(error instanceof PostmarkDeliveryError ? error : new PostmarkDeliveryError("network", "uncertain"));
      });
      timer = setTimeout(() => {
        const error = new PostmarkDeliveryError("timeout", "uncertain");
        finish(error);
        req.destroy(error);
      }, POSTMARK_TIMEOUT_MS);
      try {
        req.write(JSON.stringify(payload));
        req.end();
      } catch {
        const error = new PostmarkDeliveryError("request_setup", "uncertain");
        finish(error);
        req.destroy(error);
      }
    } catch {
      finish(new PostmarkDeliveryError("request_setup", "not_sent"));
    }
  });
}
