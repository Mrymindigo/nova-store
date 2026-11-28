import type { Metadata } from 'next';
import { getPageAlternates } from '../../utils/seo';
import HeroBanner from "@/components/hero";
import CategorySection from '../../components/categories';
import ProductsSection from '../../components/products/productsSection';
import { parseProductQuery } from '../../utils/productQuery';
import type { RawSearchParams } from '../../types/productQuery';

interface HomePageProps {
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return { alternates: getPageAlternates(locale) };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const query = parseProductQuery(await searchParams);

  return (
    <>
      <HeroBanner />
      <CategorySection />
      <ProductsSection query={query} />
    </>
  );
}