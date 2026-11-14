# AGENTS.md — PluggedIn Pros Website

## Project context

This repository contains the PluggedIn Pros website, built with Next.js and deployed through Vercel.

The website integrates with Notion and Make.com for client onboarding. The onboarding architecture is currently under review and should not be treated as finalized.

## Development principles

- Prefer simple, maintainable solutions appropriate for a small business.
- Preserve existing behavior unless a change has been explicitly authorized.
- Distinguish observed implementation behavior from assumptions and recommendations.
- Avoid unnecessary dependencies, abstractions, and architectural complexity.
- Do not treat existing code as authoritative evidence of intended business requirements.

## Change control

- Inspect the current Git branch, working tree, and relevant files before making changes.
- Preserve existing uncommitted work.
- Do not discard, overwrite, or revert changes without explicit authorization.
- Do not modify application code during read-only audit assignments.
- Do not commit, push, merge, or deploy without explicit authorization.
- Do not modify production services, databases, integrations, or environment variables without explicit authorization.

## Security

- Never disclose credentials, API keys, webhook secrets, or other sensitive values.
- Do not include secrets in source files, reports, logs, or commits.
- Do not send live onboarding submissions or trigger external integrations during an audit.
- Use synthetic data for authorized testing.

## Reporting

For audit assignments, report:

1. Files and components inspected.
2. Current behavior supported by the code.
3. Dependencies on external systems.
4. Security, reliability, and data-integrity concerns.
5. Unverified assumptions and missing evidence.
6. Recommendations, clearly separated from findings.

For implementation assignments, summarize changed files, tests performed, results, and remaining risks.
