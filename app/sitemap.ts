import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.APP_BASE_URL || 'https://youracademy.com.bd';
  const routes = ['', '/preli-question-bank', '/written-question-bank', '/model-test', '/quiz', '/news', '/pricing', '/faq', '/privacy-policy'];
  return routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date(), changeFrequency: route === '' ? 'weekly' : 'monthly', priority: route === '' ? 1 : 0.7 }));
}
