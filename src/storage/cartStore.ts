import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';

interface CartState {
    items: CartItem[];
    addItem: (product: Product) => void;
    increaseQuantity: (id: number) => void;
    decreaseQuantity: (id: number) => void;
    removeItem: (id: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            items: [],

            addItem: (product) =>
                set((state) => {
                    const existing = state.items.find((item) => item.id === product.id);


                    if (existing) {
                        return {
                            items: state.items.map((item) =>
                                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
                            ),
                        };
                    }

                    return {
                        items: [
                            ...state.items,
                            {
                                id: product.id,
                                title: product.title,
                                price: product.price,
                                image: product.image,
                                quantity: 1,
                            },
                        ],
                    };
                }),

            increaseQuantity: (id) =>
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
                    ),
                })),


            decreaseQuantity: (id) =>
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item,
                    ),
                })),

            removeItem: (id) =>
                set((state) => ({ items: state.items.filter((item) => item.id !== id) })),

            clearCart: () => set({ items: [] }),
        }),
        { name: 'nova-cart' }, // save key on localstorage
    ),
);