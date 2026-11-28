import type { MetadataRoute } from 'next';
import { getLanguageUrls, getLocalizedUrl } from '../utils/seo';
import { routing } from '../utils/routing';

export default function sitemap(): MetadataRoute.Sitemap {
    return routing.locales.map((locale) => ({
        url: getLocalizedUrl(locale),
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 1,
        alternates: { languages: getLanguageUrls() },
    }));
}