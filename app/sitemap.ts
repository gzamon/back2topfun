import { MetadataRoute } from 'next'
import { GLOBAL_CONFIG } from '@/config/global'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: GLOBAL_CONFIG.baseUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${GLOBAL_CONFIG.baseUrl}/en`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    {
      url: `${GLOBAL_CONFIG.baseUrl}/docs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    {
      url: `${GLOBAL_CONFIG.baseUrl}/examples`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ]
}