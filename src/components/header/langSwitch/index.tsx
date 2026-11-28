'use client';

import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { LuLanguages } from 'react-icons/lu';
import { Locale } from '../../../types/enums/Locale';
import { usePathname } from '../../../utils/navigation';
import { SwitchLink } from './style';

export default function LanguageSwitch() {
    const t = useTranslations('header.language');
    const locale = useLocale();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const otherLocale = locale === Locale.Fa ? Locale.En : Locale.Fa;

    return (
        <SwitchLink
            href={{ pathname, query: Object.fromEntries(searchParams.entries()) }}
            locale={otherLocale}
            lang={otherLocale}
            aria-label={t('label')}
        >
            <LuLanguages aria-hidden="true" />
            {t('short')}
        </SwitchLink>
    );
}