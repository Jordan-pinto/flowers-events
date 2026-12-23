import type { MetadataRoute } from 'next'
import { SITE } from '../lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const maj = new Date()
  return [
    { url: `${SITE.url}/`, lastModified: maj, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE.url}/carte`, lastModified: maj, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/contact`, lastModified: maj, changeFrequency: 'yearly', priority: 0.8 },
  ]
}
