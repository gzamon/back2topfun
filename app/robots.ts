import { MetadataRoute } from 'next'
import { GLOBAL_CONFIG } from '@/config/global'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: `${GLOBAL_CONFIG.baseUrl}/sitemap.xml`,
  }
}