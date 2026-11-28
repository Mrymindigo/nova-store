
import { getTranslations } from 'next-intl/server';
import Container from '../../shared/container';
import { RoutePath, SectionId } from '../../types/enums/RoutPath';
import heroBanner from '@/assets/image/hero_banner.png';
import HeroImg from './heroBanner/HeroImg';
import { Hero, ImgContainer, Content, ViewProductBtn } from './style';

export default async function HeroBanner() {
  const t = await getTranslations('hero');

  return (
    <Hero>
      <ImgContainer>
        <HeroImg src={heroBanner} alt="" sizes="100vw"  />
      </ImgContainer>

      <Container>
        <Content>
          <h1>{t('title')}</h1>
          <p>{t('description')}</p>
          <ViewProductBtn href={`${RoutePath.Home}#${SectionId.Products}`}>
            {t('cta')}
          </ViewProductBtn>
        </Content>
      </Container>
    </Hero>
  );
}