'use client';

import { useTranslations } from 'next-intl';
import { LuShoppingCart } from 'react-icons/lu';
import { useCartStore } from '../../../storage/cartStore';
import type { Product } from '../../../types/product';
import { Button } from './style';

interface AddToCartButtonProps {
    product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
    const t = useTranslations('product');
    const addItem = useCartStore((state) => state.addItem);

    return (
        <Button type="button" onClick={() => addItem(product)}>
            <LuShoppingCart aria-hidden="true" />
            {t('addToCart')}
        </Button>
    );
}