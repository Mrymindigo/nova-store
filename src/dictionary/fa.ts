import type { Dictionary } from './en';

export const fa: Dictionary = {
    metadata: {
        title: 'فروشگاه NOVA',
        description:
            'مجموعه‌ای از محصولات متنوع را در فروشگاه نوا ببینید و با تجربه‌ای مدرن، به‌سادگی خرید کنید و سبد خرید خود را مدیریت کنید.',
    },
    header: {
        theme: { toDark: 'تغییر به حالت تیره', toLight: 'تغییر به حالت روشن' },
        search: { placeholder: 'جستجو در محصولات...', label: 'جستجو' },
        nav: {
            label: 'ناوبری اصلی',
            home: 'خانه',
            categories: 'دسته‌بندی‌ها',
            products: 'محصولات',
        },
        menu: { title: 'منو', open: 'باز کردن منو', close: 'بستن منو' },
        cart: { label: 'سبد خرید، {count} کالا' },
        language: { label: 'تغییر زبان به انگلیسی', short: 'EN' },
    },
    hero: {
        title: "انتخاب هوشمندانه، خرید آسان",
        description: "با نوا، تجربه خریدی متفاوت را تجربه کنید",
        cta: "مشاهده محصولات",
    },
    product: {
        addToCart: 'افزودن به سبد',
        rating: 'امتیاز {rate, number} از ۵ از {count, number} نظر',
    },
    categories: {
        electronics: 'کالای دیجیتال',
        jewelery: 'زیورآلات',
        mensClothing: 'پوشاک مردانه',
        womensClothing: 'پوشاک زنانه',
    },
    categorySection: { title: 'دسته‌بندی‌ها' },
    productsSection: {
        title: 'محصولات منتخب',
        loading: 'در حال بارگذاری محصولات',
        empty: 'در حال حاضر محصولی موجود نیست',
        noResults: 'محصولی با این جستجو یا فیلتر پیدا نشد',
        error: 'دریافت محصولات انجام نشد. دوباره تلاش کنید.',
        retry: 'تلاش مجدد',
        filters: {
            category: 'دسته‌بندی',
            allCategories: 'همه دسته‌بندی‌ها',
            sort: 'مرتب‌سازی بر اساس',
        },
        sort: {
            default: 'پیش‌فرض',
            priceAsc: 'قیمت: کم به زیاد',
            priceDesc: 'قیمت: زیاد به کم',
            titleAsc: 'عنوان: الف تا ی',
        },
        pagination: {
            label: 'صفحه‌های محصولات',
            previous: 'صفحه قبل',
            next: 'صفحه بعد',
            page: 'صفحه {page, number}',
        },
    },

    cart: {
        title: 'سبد خرید',
        loading: 'در حال بارگذاری سبد خرید',
        empty: 'سبد خرید شما خالی است',
        emptyHint: 'محصولات را ببینید و چیزی که دوست دارید به سبد اضافه کنید.',
        continueShopping: 'ادامه خرید',
        unitPrice: 'قیمت واحد: {price}',
        increase: 'افزایش تعداد {title}',
        decrease: 'کاهش تعداد {title}',
        remove: 'حذف {title} از سبد',
        summary: 'خلاصه سفارش',
        itemsCount: 'تعداد کالا',
        total: 'مبلغ کل',
        clear: 'خالی کردن سبد',
        namespace: 'cart',
    },
    validation: {
        required: 'این فیلد الزامی است',
        invalidEmail: 'ایمیل معتبر وارد کنید',
    },
    footer: {
        tagline: 'فروشگاهی برای همه',
        guide: {
            title: 'راهنمای خرید',
            shipping: 'روش‌های ارسال',
            returns: 'بازگشت کالا',
            payment: 'پرداخت امن',
            faq: 'سوالات متداول',
        },
        links: {
            title: 'لینک‌های مفید',
            home: 'خانه',
            products: 'محصولات',
            about: 'درباره ما',
            contact: 'تماس با ما',
        },
        social: {
            label: 'شبکه‌های اجتماعی',
            telegram: 'تلگرام',
            instagram: 'اینستاگرام',
            linkedin: 'لینکدین',
            twitter: 'ایکس (توییتر)',
        },
        newsletter: {
            title: 'با ما در ارتباط باشید!',
            description: 'برای دریافت جدیدترین پیشنهادها در خبرنامه عضو شوید.',
            label: 'آدرس ایمیل',
            placeholder: 'آدرس ایمیل شما...',
            submit: 'عضویت',
            submitting: 'در حال ثبت...',
            success: 'سپاس! عضویت شما ثبت شد.',
            error: 'مشکلی پیش آمد. دوباره تلاش کنید.',
        },
        copyright: '© {year} نوا. تمامی حقوق محفوظ است.',
    },
};