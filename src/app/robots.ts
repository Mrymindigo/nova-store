import type { MetadataRoute } from 'next';
import { RoutePath } from '../types/enums/RoutPath';
import { getAbsoluteUrl } from '../utils/seo';
import { routing } from '../utils/routing';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                //cart page for 2 lang
                disallow: routing.locales.map((locale) => `/${locale}${RoutePath.Cart}`),
            },
        ],
        sitemap: getAbsoluteUrl('/sitemap.xml'),
    };
}