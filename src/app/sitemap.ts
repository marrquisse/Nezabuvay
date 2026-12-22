import type { MetadataRoute } from 'next';
import { pageIndex } from '@/data/page-index';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL ?? 'http://localhost:3000';
  return ['/', ...Object.keys(pageIndex)].map(path => ({ url: new URL(path, origin).toString() }));
}
