import type { Metadata } from 'next';
import { Locale } from '../types/enums/Locale';
import { env } from './env';
import { routing } from './routing';

const baseUrl = env.siteUrl.replace(/\/+$/, '');

export const getAbsoluteUrl = (path: string): string => `${baseUrl}${path}`;

export const getLocalizedUrl = (locale: string, path = ''): string =>
    getAbsoluteUrl(`/${locale}${path}`);

// { fa: 'https://.../fa', en: 'https://.../en' }
export const getLanguageUrls = (path = ''): Record<string, string> =>
    Object.fromEntries(routing.locales.map((locale) => [locale, getLocalizedUrl(locale, path)]));

export const getPageAlternates = (locale: string, path = ''): Metadata['alternates'] => ({
    canonical: getLocalizedUrl(locale, path),
    languages: {
        ...getLanguageUrls(path),
        'x-default': getLocalizedUrl(routing.defaultLocale, path),
    },
});

export const getOpenGraphLocale = (locale: string): string =>
    locale === Locale.Fa ? 'fa_IR' : 'en_US';