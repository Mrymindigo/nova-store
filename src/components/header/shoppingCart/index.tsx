'use client';

import { useTranslations } from 'next-intl';
import { LuShoppingCart } from 'react-icons/lu';
import { useCartStore } from '../../../storage/cartStore';
import { RoutePath } from '../../../types/enums/RoutPath';
import { getTotalCount } from '../../../utils/cart';
import { useHydrated } from '../../../utils/useHydrate';
import { CartLink, Badge } from './style';

export default function ShoppingCart() {
  const t = useTranslations('header.cart');
  const items = useCartStore((state) => state.items);
  const hydrated = useHydrated();

  const count = hydrated ? getTotalCount(items) : 0;

  return (
    <CartLink href={RoutePath.Cart} aria-label={t('label', { count })}>
      <LuShoppingCart />
      {count > 0 && <Badge>{count}</Badge>}
    </CartLink>
  );
}