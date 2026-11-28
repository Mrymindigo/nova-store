'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { LuMinus, LuPlus, LuTrash2 } from 'react-icons/lu';
import type { CartItem } from '../../../types/cart';
import {Row,ImageBox,ProductImage,Info,Title,UnitPrice,Quantity,QuantityButton,QuantityValue,LineTotal,RemoveButton,} from './style';

interface CartItemRowProps {
    item: CartItem;
    onIncrease: (id: number) => void;
    onDecrease: (id: number) => void;
    onRemove: (id: number) => void;
}

export default function CartItemRow({ item, onIncrease, onDecrease, onRemove }: CartItemRowProps) {
    const t = useTranslations('cart');
    const format = useFormatter();

    const formatPrice = (value: number) =>
        format.number(value, { style: 'currency', currency: 'USD' });

    return (
        <Row>
            <ImageBox>
                <ProductImage src={item.image} alt="" fill sizes="88px" />
            </ImageBox>

            <Info>
                <Title>{item.title}</Title>
                <UnitPrice>{t('unitPrice', { price: formatPrice(item.price) })}</UnitPrice>
            </Info>

            <Quantity>
                <QuantityButton
                    type="button"
                    aria-label={t('decrease', { title: item.title })}
                    disabled={item.quantity <= 1}
                    onClick={() => onDecrease(item.id)}
                >
                    <LuMinus aria-hidden="true" />
                </QuantityButton>
                <QuantityValue aria-live="polite">{format.number(item.quantity)}</QuantityValue>
                <QuantityButton
                    type="button"
                    aria-label={t('increase', { title: item.title })}
                    onClick={() => onIncrease(item.id)}
                >
                    <LuPlus aria-hidden="true" />
                </QuantityButton>
            </Quantity>

            <LineTotal>{formatPrice(item.price * item.quantity)}</LineTotal>

            <RemoveButton
                type="button"
                aria-label={t('remove', { title: item.title })}
                onClick={() => onRemove(item.id)}
            >
                <LuTrash2 aria-hidden="true" />
            </RemoveButton>
        </Row>
    );
}