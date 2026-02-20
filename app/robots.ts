import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/checkout', '/payment', '/order-success'],
      },
    ],
    sitemap: 'https://customtees.in/sitemap.xml',
  };
}
