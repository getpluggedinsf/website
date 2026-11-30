import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://getpluggedinsf.com'

  return [
    '/',
    '/services',
    '/services/network-planning',
    '/services/network-design-implementation',
    '/services/network-maintenance-support',
    '/restaurants',
    '/about',
    '/contact',
    '/legal/privacy-policy',
    '/legal/client-service-terms',
  ].map((path) => ({ url: `${baseUrl}${path}` }))
}
