'use client';

import { useFormatter, useTranslations } from 'next-intl';
import Container from '../../../shared/container';
import { useCartStore } from '../../../storage/cartStore';
import { RoutePath } from '../../../types/enums/RoutPath';
import { getTotalCount, getTotalPrice } from '../../../utils/cart';
import { useHydrated } from '../../../utils/useHydrate';
import CartItemRow from '../cartItemRow';
import {
  Section,
  Title,
  Layout,
  List,
  Summary,
  SummaryTitle,
  SummaryRow,
  ClearButton,
  EmptyBox,
  ShopLink,
} from './style';

export default function CartView() {
  const t = useTranslations('cart');
  const format = useFormatter();
  const hydrated = useHydrated();

  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  return (
    <Section>
      <Container>
        <Title>{t('title')}</Title>

        {!hydrated ? (
          <p role="status">{t('loading')}</p>
        ) : items.length === 0 ? (
          <EmptyBox>
            <p>{t('empty')}</p>
            <p>{t('emptyHint')}</p>
            <ShopLink href={RoutePath.Home}>{t('continueShopping')}</ShopLink>
          </EmptyBox>
        ) : (
          <Layout>
            <List>
              {items.map((item) => (
                <li key={item.id}>
                  <CartItemRow
                    item={item}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                    onRemove={removeItem}
                  />
                </li>
              ))}
            </List>

            <Summary>
              <SummaryTitle>{t('summary')}</SummaryTitle>
              <SummaryRow>
                <span>{t('itemsCount')}</span>
                <span>{format.number(getTotalCount(items))}</span>
              </SummaryRow>
              <SummaryRow $strong>
                <span>{t('total')}</span>
                <span>
                  {format.number(getTotalPrice(items), { style: 'currency', currency: 'USD' })}
                </span>
              </SummaryRow>
              <ClearButton type="button" onClick={clearCart}>
                {t('clear')}
              </ClearButton>
            </Summary>
          </Layout>
        )}
      </Container>
    </Section>
  );
}