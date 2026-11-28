export const en = {
    metadata: {
        title: 'NOVA Store',
        description:
            'Discover and explore a wide range of products at NOVA Store. Enjoy a modern shopping experience with easy product browsing and cart management.',
    },
    header: {
        theme: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
        search: { placeholder: 'Search products...', label: 'Search' },
        nav: {
            label: 'Main navigation',
            home: 'Home',
            categories: 'Categories',
            products: 'Products',
        },
        menu: { title: 'Menu', open: 'Open menu', close: 'Close menu' },
        cart: { label: 'Shopping cart, {count} items' },
        language: { label: 'Switch language to Persian', short: 'FA' },
    },

    hero: {
        title: "Smart Choices, Easy Shopping",
        description: "Enjoy a different shopping experience with Nova",
        cta: "Explore Products",
    },
    product: {
        addToCart: 'Add to cart',
        rating: 'Rating {rate, number} out of 5 from {count, number} reviews',
    },
    categories: {
        electronics: 'Electronics',
        jewelery: 'Jewelry',
        mensClothing: "Men's clothing",
        womensClothing: "Women's clothing",
    },
    categorySection: { title: 'Categories' },
    productsSection: {
        title: 'Featured products',
        loading: 'Loading products',
        empty: 'No products available right now',
        noResults: 'No products match your search or filters',
        error: 'Could not load products. Please try again.',
        retry: 'Try again',
        filters: {
            category: 'Category',
            allCategories: 'All categories',
            sort: 'Sort by',
        },
        sort: {
            default: 'Default',
            priceAsc: 'Price: low to high',
            priceDesc: 'Price: high to low',
            titleAsc: 'Title: A to Z',
        },
        pagination: {
            label: 'Products pages',
            previous: 'Previous page',
            next: 'Next page',
            page: 'Page {page, number}',
        },
    },
    cart: {
        title: 'Shopping cart',
        loading: 'Loading your cart',
        empty: 'Your cart is empty',
        emptyHint: 'Browse our products and add something you like.',
        continueShopping: 'Continue shopping',
        unitPrice: 'Unit price: {price}',
        increase: 'Increase quantity of {title}',
        decrease: 'Decrease quantity of {title}',
        remove: 'Remove {title} from cart',
        summary: 'Order summary',
        itemsCount: 'Items',
        total: 'Total',
        clear: 'Clear cart',
        namespace: 'cart',
    },
    validation: {
        required: 'This field is required',
        invalidEmail: 'Enter a valid email address',
    },
    footer: {
        tagline: 'A shop for everyone',
        guide: {
            title: 'Shopping guide',
            shipping: 'Shipping methods',
            returns: 'Returns',
            payment: 'Secure payment',
            faq: 'FAQ',
        },
        links: {
            title: 'Useful links',
            home: 'Home',
            products: 'Products',
            about: 'About us',
            contact: 'Contact us',
        },
        social: {
            label: 'Social media',
            telegram: 'Telegram',
            instagram: 'Instagram',
            linkedin: 'LinkedIn',
            twitter: 'X (Twitter)',
        },
        newsletter: {
            title: 'Stay in touch!',
            description: 'Subscribe to get our latest offers.',
            label: 'Email address',
            placeholder: 'Your email address...',
            submit: 'Subscribe',
            submitting: 'Subscribing...',
            success: 'Thank you! You are subscribed.',
            error: 'Something went wrong. Please try again.',
        },
        copyright: '© {year} NOVA. All rights reserved.',
    },
};

export type Dictionary = typeof en;