import type { MetadataRoute } from 'next';
import { navigation } from '../content/labels';
import { absoluteUrl } from '../lib/paths';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...navigation.map(link => link.href)].flatMap(path => {
    const url = absoluteUrl(path);
    return url ? [{ url }] : [];
  });
}
