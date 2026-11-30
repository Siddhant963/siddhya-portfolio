import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://siddhyatechnology.in/sitemap.xml',
    host: 'https://siddhyatechnology.in',
  }
}
