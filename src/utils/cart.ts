import type { CartItem } from '../types/cart';

export const getTotalCount = (items: CartItem[]): number =>
    items.reduce((sum, item) => sum + item.quantity, 0);

export const getTotalPrice = (items: CartItem[]): number =>
    items.reduce((sum, item) => sum + item.price * item.quantity, 0);