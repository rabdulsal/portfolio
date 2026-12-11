import type { MetadataRoute } from 'next';
import { SITE_URL, getAllPosts, postUrl } from '@/lib/blog';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getAllPosts()).filter((p) => p.status === 'published');
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/book` },
    { url: `${SITE_URL}/advisory` },
    { url: `${SITE_URL}/aeo` },
    { url: `${SITE_URL}/services` },
    { url: `${SITE_URL}/web-design` },
    { url: `${SITE_URL}/seo` },
    { url: `${SITE_URL}/tools` },
    { url: `${SITE_URL}/tools/missed-call-leak` },
    { url: `${SITE_URL}/tools/no-show-cost` },
    { url: `${SITE_URL}/tools/recall-reactivation` },
    { url: `${SITE_URL}/web-design-for-dentists` },
    { url: `${SITE_URL}/web-design-for-med-spas` },
    { url: `${SITE_URL}/web-design-for-attorneys` },
    { url: `${SITE_URL}/web-design-for-therapists` },
    { url: `${SITE_URL}/web-design-for-chiropractors` },
    ...(posts.length ? [{ url: `${SITE_URL}/blog/` }] : []),
    ...posts.map((p) => ({ url: postUrl(p.slug), lastModified: p.publishedAt })),
  ];
}
