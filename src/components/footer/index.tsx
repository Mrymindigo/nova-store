import { getTranslations } from 'next-intl/server';
import { FaInstagram, FaLinkedinIn, FaTelegram, FaXTwitter } from 'react-icons/fa6';
import { HiMiniShoppingBag } from 'react-icons/hi2';
import Container from '../../shared/container';
import { RoutePath, SectionId } from '../../types/enums/RoutPath';
import NewsletterForm from './newsletterForm/inedx';
import {
  FooterBar,
  Grid,
  Brand,
  BrandName,
  Muted,
  Column,
  ColumnTitle,
  PlainList,
  FooterLink,
  SocialList,
  SocialLink,
  Bottom,
} from './style';

const guideKeys = ['shipping', 'returns', 'payment', 'faq'] as const;

const socialLinks = [
  { key: 'telegram', href: 'https://t.me', icon: <FaTelegram /> },
  { key: 'instagram', href: 'https://instagram.com', icon: <FaInstagram /> },
  { key: 'linkedin', href: 'https://linkedin.com', icon: <FaLinkedinIn /> },
  { key: 'twitter', href: 'https://x.com', icon: <FaXTwitter /> },
] as const;

export default async function Footer() {
  const t = await getTranslations('footer');
  const year = String(new Date().getFullYear());

  return (
    <FooterBar>
      <Container>
        <Grid>
          <Brand>
            <BrandName>
              <HiMiniShoppingBag aria-hidden="true" />
              NOVA
            </BrandName>
            <Muted>{t('tagline')}</Muted>
            <SocialList aria-label={t('social.label')}>
              {socialLinks.map((social) => (
                <li key={social.key}>
                  <SocialLink
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(`social.${social.key}`)}
                  >
                    {social.icon}
                  </SocialLink>
                </li>
              ))}
            </SocialList>
          </Brand>

          <Column>
            <ColumnTitle>{t('guide.title')}</ColumnTitle>
            <PlainList>
              {guideKeys.map((key) => (
                <li key={key}>{t(`guide.${key}`)}</li>
              ))}
            </PlainList>
          </Column>

          <Column>
            <ColumnTitle>{t('links.title')}</ColumnTitle>
            <PlainList>
              <li>
                <FooterLink href={RoutePath.Home}>{t('links.home')}</FooterLink>
              </li>
              <li>
                <FooterLink href={`${RoutePath.Home}#${SectionId.Products}`}>
                  {t('links.products')}
                </FooterLink>
              </li>
              <li>{t('links.about')}</li>
              <li>{t('links.contact')}</li>
            </PlainList>
          </Column>

          <Column>
            <ColumnTitle>{t('newsletter.title')}</ColumnTitle>
            <Muted>{t('newsletter.description')}</Muted>
            <NewsletterForm />
          </Column>
        </Grid>

        <Bottom>{t('copyright', { year })}</Bottom>
      </Container>
    </FooterBar>
  );
}