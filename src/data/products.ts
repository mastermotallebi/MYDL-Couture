import type { CategoryId } from './categories';

import princessTulleImg from '../assets/images/product_princess_tulle_dress_1797929621829.jpg';
import ivoryLaceBlouseImg from '../assets/images/product_ivory_lace_blouse_1797929621584.jpg';
import champagneSatinImg from '../assets/images/product_champagne_satin_gown_1797929623505.jpg';
import roseTweedSetImg from '../assets/images/product_rose_tweed_set_1797929622742.jpg';
import tulleSkirtSvg from '../assets/images/product_tulle_skirt.svg';
import pearlCorsetSvg from '../assets/images/product_pearl_corset.svg';
import bowCardiganSvg from '../assets/images/product_bow_cardigan.svg';
import bowHeadbandSvg from '../assets/images/product_bow_headband.svg';
import jacquardCoatSvg from '../assets/images/product_jacquard_coat.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface SizeGuideRow {
  size: string;
  bust: string;
  waist: string;
  hip: string;
  length: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  sizeGuide?: SizeGuideRow[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

const STANDARD_DRESS_SIZE_GUIDE: SizeGuideRow[] = [
  { size: '۳۶ (S)', bust: '۸۴ تا ۸۸', waist: '۶۶ تا ۷۰', hip: '۹۰ تا ۹۴', length: '۱۱۸' },
  { size: '۳۸ (M)', bust: '۸۸ تا ۹۲', waist: '۷۰ تا ۷۴', hip: '۹۴ تا ۹۸', length: '۱۲۰' },
  { size: '۴۰ (L)', bust: '۹۲ تا ۹۶', waist: '۷۴ تا ۷۸', hip: '۹۸ تا ۱۰۲', length: '۱۲۲' },
];

const STANDARD_TOP_SIZE_GUIDE: SizeGuideRow[] = [
  { size: '۳۶ (S)', bust: '۸۴ تا ۸۸', waist: '۶۶ تا ۷۰', hip: '—', length: '۵۶' },
  { size: '۳۸ (M)', bust: '۸۸ تا ۹۲', waist: '۷۰ تا ۷۴', hip: '—', length: '۵۷' },
  { size: '۴۰ (L)', bust: '۹۲ تا ۹۶', waist: '۷۴ تا ۷۸', hip: '—', length: '۵۸' },
  { size: '۴۲ (XL)', bust: '۹۶ تا ۱۰۰', waist: '۷۸ تا ۸۲', hip: '—', length: '۶۰' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'mydl-princess-tulle',
    title: 'پیراهن میدی پرنسسی تور لایه‌ای مدل Aurore',
    englishModel: 'MYDL Aurore Tulle Dress',
    brandName: 'MYDL Couture',
    categoryId: 'princess-dress',
    categoryLabel: 'پیراهن پرنسسی',
    image: princessTulleImg,
    gallery: [princessTulleImg, tulleSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن پرنسسی با بالاتنه مرواریددوزی، بندهای روبانی پاپیون‌دار و دامن چندلایه تور نرم برای مراسم و عکاسی.',
    fullDescription:
      'مدل نمونه Aurore با الهام از طراحی‌های رمانتیک و پرنسسی آماده شده است. ترکیب بالاتنه خوش‌فرم، حاشیه مروارید ظریف و دامن پف‌دار تور، سیلوئتی رویایی و دخترانه می‌سازد. مشخصات، قیمت و موجودی این محصول به‌صورت نمایشی ثبت شده است.',
    variants: [
      {
        id: 'aurore-blush-36',
        label: 'صورتی بلاش · سایز ۳۶ (S)',
        colorName: 'صورتی بلاش',
        colorHex: '#E6BDC4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 4650000,
        originalPrice: 5100000,
        stock: 6,
        image: princessTulleImg,
      },
      {
        id: 'aurore-blush-38',
        label: 'صورتی بلاش · سایز ۳۸ (M)',
        colorName: 'صورتی بلاش',
        colorHex: '#E6BDC4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 4650000,
        originalPrice: 5100000,
        stock: 4,
        image: princessTulleImg,
      },
      {
        id: 'aurore-blush-40',
        label: 'صورتی بلاش · سایز ۴۰ (L)',
        colorName: 'صورتی بلاش',
        colorHex: '#E6BDC4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 4850000,
        stock: 0,
        image: princessTulleImg,
      },
      {
        id: 'aurore-ivory-36',
        label: 'عاجی شیری · سایز ۳۶ (S)',
        colorName: 'عاجی شیری',
        colorHex: '#EFE8DF',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 4750000,
        stock: 3,
        image: princessTulleImg,
      },
      {
        id: 'aurore-ivory-38',
        label: 'عاجی شیری · سایز ۳۸ (M)',
        colorName: 'عاجی شیری',
        colorHex: '#EFE8DF',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 4750000,
        stock: 5,
        image: princessTulleImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'تور ابریشمی نرم چندلایه و آستر کرپ پنبه‌ای' },
      { label: 'جزئیات طراحی', value: 'بالاتنه فنردار ظریف، مرواریددوزی و بند پاپیونی' },
      { label: 'قد پیراهن', value: 'میدی (حدود ۱۲۰ سانتی‌متر از سرشانه)' },
      { label: 'نحوه بسته شدن', value: 'زیپ مخفی پشت لباس همراه با قزن ظریف' },
      { label: 'پیشنهاد نگهداری', value: 'خشکشویی ملایم یا بخاردهی از فاصله مناسب' },
    ],
    sizeGuide: STANDARD_DRESS_SIZE_GUIDE,
    faqs: [
      {
        question: 'آیا دامن تور بدن‌نما است؟',
        answer: 'در طراحی نمونه این مدل، آستر کامل و لطیف هم‌رنگ زیر لایه‌های تور در نظر گرفته شده است.',
      },
      {
        question: 'اگر بین دو سایز هستم، کدام را انتخاب کنم؟',
        answer: 'به‌دلیل ساختار کرستی بالاتنه، توصیه می‌شود اندازه دور سینه و کمر را با جدول سایز نمونه مقایسه کنید.',
      },
    ],
  },
  {
    id: 'mydl-champagne-satin',
    title: 'پیراهن مجلسی ساتن دوشس پاپیون‌دار مدل Céleste',
    englishModel: 'MYDL Céleste Satin Gown',
    brandName: 'MYDL Couture',
    categoryId: 'princess-dress',
    categoryLabel: 'پیراهن پرنسسی',
    image: champagneSatinImg,
    gallery: [champagneSatinImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پیراهن مجلسی ساتن با یقه دراپه ظریف، کمر کرستی و پاپیون برجسته روی کمر با درخشش طبیعی پارچه.',
    fullDescription:
      'مدل نمونه Céleste با تمرکز بر ایستایی فاخر ساتن دوشس و خطوط کلاسیک بالاتنه طراحی شده است. درخشش آرام رنگ شامپاینی‌رز و پاپیون دقیق کمر، این کار را به گزینه‌ای محبوب برای مهمانی‌های رسمی تبدیل می‌کند.',
    variants: [
      {
        id: 'celeste-rose-36',
        label: 'شامپاینی رز · سایز ۳۶ (S)',
        colorName: 'شامپاینی رز',
        colorHex: '#C9A49B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 5200000,
        originalPrice: 5700000,
        stock: 5,
        image: champagneSatinImg,
      },
      {
        id: 'celeste-rose-38',
        label: 'شامپاینی رز · سایز ۳۸ (M)',
        colorName: 'شامپاینی رز',
        colorHex: '#C9A49B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 5200000,
        originalPrice: 5700000,
        stock: 7,
        image: champagneSatinImg,
      },
      {
        id: 'celeste-pearl-38',
        label: 'کرم صدفی · سایز ۳۸ (M)',
        colorName: 'کرم صدفی',
        colorHex: '#EAE0D5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 5350000,
        stock: 3,
        image: champagneSatinImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن دوشس با ایستایی متوسط و لطیف' },
      { label: 'فرم یقه', value: 'یقه دراپه کلاسیک همراه با بند ثابت' },
      { label: 'آستر', value: 'آستر هم‌رنگ سبک در بالاتنه و دامن' },
      { label: 'نحوه نگهداری', value: 'خشکشویی تخصصی؛ اتوکشی با بخار از پشت پارچه' },
    ],
    sizeGuide: STANDARD_DRESS_SIZE_GUIDE,
    faqs: [
      {
        question: 'آیا پاپیون کمر جداشدنی است؟',
        answer: 'در این طراحی نمونه، پاپیون به‌صورت دوخته‌شده و ثابت روی خط کمر قرار می‌گیرد تا فرم آن تغییر نکند.',
      },
    ],
  },
  {
    id: 'mydl-rose-tweed-set',
    title: 'ست دو‌تکه کت تویید مرواریددار و دامن تور مدل Colette',
    englishModel: 'MYDL Colette Tweed Set',
    brandName: 'MYDL Couture',
    categoryId: 'sets',
    categoryLabel: 'ست و کت‌دامن',
    image: roseTweedSetImg,
    gallery: [roseTweedSetImg, tulleSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ست پینترستی شامل کت کوتاه تویید رز داستی با دکمه‌های مرواریدی و دامن میدی تور پلیسه‌ای عاجی.',
    fullDescription:
      'ست نمونه Colette برای استایل‌های خاص، ظریف و دخترانه در دورهمی‌ها و عکاسی‌های فصلی طراحی شده است. کت تویید خوش‌دوخت و دامن تور لطیف هر دو به‌صورت جداگانه نیز با سایر لباس‌های کمد شما قابل ست کردن هستند.',
    variants: [
      {
        id: 'colette-dusty-36',
        label: 'رز داستی / عاجی · سایز ۳۶ (S)',
        colorName: 'رز داستی / عاجی',
        colorHex: '#BA7E88',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 4900000,
        originalPrice: 5400000,
        stock: 8,
        image: roseTweedSetImg,
      },
      {
        id: 'colette-dusty-38',
        label: 'رز داستی / عاجی · سایز ۳۸ (M)',
        colorName: 'رز داستی / عاجی',
        colorHex: '#BA7E88',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 4900000,
        originalPrice: 5400000,
        stock: 4,
        image: roseTweedSetImg,
      },
      {
        id: 'colette-dusty-40',
        label: 'رز داستی / عاجی · سایز ۴۰ (L)',
        colorName: 'رز داستی / عاجی',
        colorHex: '#BA7E88',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 5100000,
        stock: 3,
        image: roseTweedSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست (نمونه)', value: 'کت کوتاه تویید بوکله + دامن تور پلیسه‌ای آستردار' },
      { label: 'دکمه‌ها', value: 'مرواریدی با پایه فلزی ظریف' },
      { label: 'قد کت / دامن', value: 'کت حدود ۴۵ سانتی‌متر · دامن حدود ۷۸ سانتی‌متر' },
      { label: 'فصل مناسب', value: 'بهار، پاییز و دورهمی‌های داخل سالن' },
    ],
    sizeGuide: STANDARD_DRESS_SIZE_GUIDE,
    faqs: [
      {
        question: 'آیا کمر دامن دارای کش مخفی است؟',
        answer: 'در طراحی نمونه این ست، بخش پشت کمر دامن کش نرم مخفی دارد تا تن‌خور راحت‌تری ایجاد کند.',
      },
    ],
  },
  {
    id: 'mydl-ivory-lace-blouse',
    title: 'شومیز دانتل فرانسوی یقه پاپیونی مدل Camille',
    englishModel: 'MYDL Camille Lace Blouse',
    brandName: 'MYDL Couture',
    categoryId: 'blouses',
    categoryLabel: 'بلوز و شومیز',
    image: ivoryLaceBlouseImg,
    gallery: [ivoryLaceBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شومیز لطیف با دانتل گل‌دار عاجی، آستین پفی کوتاه، یقه گرد حاشیه‌دوزی و دکمه‌های مرواریدی.',
    fullDescription:
      'مدل نمونه Camille انتخابی ایده‌آل برای دوست‌داران استایل وینتیج و پینترستی است. بند مخملی باریک روی یقه و بافت ظریف دانتل در کنار آستین‌های پفی، نمایی دخترانه و بسیار مرتب به هر استایلی می‌بخشد.',
    variants: [
      {
        id: 'camille-ivory-36',
        label: 'عاجی · سایز ۳۶ (S)',
        colorName: 'عاجی',
        colorHex: '#F3EDE3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 2150000,
        originalPrice: 2450000,
        stock: 10,
        image: ivoryLaceBlouseImg,
      },
      {
        id: 'camille-ivory-38',
        label: 'عاجی · سایز ۳۸ (M)',
        colorName: 'عاجی',
        colorHex: '#F3EDE3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2150000,
        originalPrice: 2450000,
        stock: 8,
        image: ivoryLaceBlouseImg,
      },
      {
        id: 'camille-ivory-40',
        label: 'عاجی · سایز ۴۰ (L)',
        colorName: 'عاجی',
        colorHex: '#F3EDE3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2250000,
        stock: 5,
        image: ivoryLaceBlouseImg,
      },
      {
        id: 'camille-pearl-42',
        label: 'سفید صدفی · سایز ۴۲ (XL)',
        colorName: 'سفید صدفی',
        colorHex: '#FAF9F6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۲ (XL)',
        price: 2250000,
        stock: 4,
        image: ivoryLaceBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دانتل ظریف فرانسوی همراه با تاپ آستری نخی' },
      { label: 'فرم آستین', value: 'کوتاه پفی با سرآستین کش‌دوزی لطیف' },
      { label: 'نوع یقه', value: 'یقه پیترپن دانتلی همراه با بند مخملی پاپیونی' },
      { label: 'شستشو', value: 'شستشوی دستی با آب سرد و شوینده ملایم' },
    ],
    sizeGuide: STANDARD_TOP_SIZE_GUIDE,
    faqs: [
      {
        question: 'آیا با دامن تور و شلوار پارچه‌ای قابل ست شدن است؟',
        answer: 'بله، قد استاندارد شومیز اجازه می‌دهد هم داخل دامن و هم روی شلوارهای کمر‌بلند قرار گیرد.',
      },
    ],
  },
  {
    id: 'mydl-tiered-tulle-skirt',
    title: 'دامن میدی تور پلیسه‌ای کمر ساتن مدل Étoile',
    englishModel: 'MYDL Étoile Tulle Skirt',
    brandName: 'MYDL Couture',
    categoryId: 'skirts',
    categoryLabel: 'دامن و کرست',
    image: tulleSkirtSvg,
    gallery: [tulleSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دامن لطیف با ریزپلیسه منظم، کمربند ساتن پاپیون‌دار و حجم‌دهی متعادل بدون سنگینی.',
    fullDescription:
      'دامن نمونه Étoile پایه اصلی بسیاری از استایل‌های دخترانه و رمانتیک میدِل است. ریزپلیسه‌های عمودی حرکت لطیفی هنگام راه‌رفتن ایجاد می‌کنند و به‌راحتی با شومیز دانتل، بافت یا کت تویید ست می‌شوند.',
    variants: [
      {
        id: 'etoile-blush-36',
        label: 'پودری روشن · سایز ۳۶ (S)',
        colorName: 'پودری روشن',
        colorHex: '#EED6DD',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 1950000,
        originalPrice: 2250000,
        stock: 9,
        image: tulleSkirtSvg,
      },
      {
        id: 'etoile-ivory-38',
        label: 'عاجی لطیف · سایز ۳۸ (M)',
        colorName: 'عاجی لطیف',
        colorHex: '#F3EEE7',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1950000,
        stock: 7,
        image: tulleSkirtSvg,
      },
      {
        id: 'etoile-mauve-40',
        label: 'رز ملایم · سایز ۴۰ (L)',
        colorName: 'رز ملایم',
        colorHex: '#CFA8B4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2050000,
        stock: 4,
        image: tulleSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'تور پلیسه‌ای نرم و آستر ساتن سبک' },
      { label: 'قد دامن', value: '۸۰ سانتی‌متر (میدی)' },
      { label: 'کمر', value: 'نوار ساتن پهن همراه با پاپیون ظریف' },
    ],
    sizeGuide: STANDARD_DRESS_SIZE_GUIDE,
    faqs: [],
  },
  {
    id: 'mydl-pearl-corset-top',
    title: 'تاپ کرستی مرواریددوزی بند روبانی مدل Fleur',
    englishModel: 'MYDL Fleur Pearl Corset',
    brandName: 'MYDL Couture',
    categoryId: 'skirts',
    categoryLabel: 'دامن و کرست',
    image: pearlCorsetSvg,
    gallery: [pearlCorsetSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'تاپ کرستی ظریف با یقه قلبی مرواریددوزی، بندهای روبانی روی شانه و برش خوش‌فرم.',
    fullDescription:
      'تاپ نمونه Fleur برای ترکیب با دامن‌های تور یا پوشیدن زیر کت‌های کوتاه مجلسی طراحی شده است. حاشیه مروارید روی خط یقه و پاپیون کوچک وسط بالاتنه جلوه‌ای لطیف و پینترستی می‌سازد.',
    variants: [
      {
        id: 'fleur-cream-36',
        label: 'کرم شیری · سایز ۳۶ (S)',
        colorName: 'کرم شیری',
        colorHex: '#F4ECEE',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 1850000,
        stock: 6,
        image: pearlCorsetSvg,
      },
      {
        id: 'fleur-blush-38',
        label: 'صورتی کمرنگ · سایز ۳۸ (M)',
        colorName: 'صورتی کمرنگ',
        colorHex: '#E8CDD4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1850000,
        stock: 5,
        image: pearlCorsetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات لطیف با آستر نخی و فنر نرم' },
      { label: 'جزئیات', value: 'حاشیه مرواریدی و بندهای قابل تنظیم روبانی' },
      { label: 'برش', value: 'فیت ظریف با یقه قلبی' },
    ],
    sizeGuide: STANDARD_TOP_SIZE_GUIDE,
    faqs: [],
  },
  {
    id: 'mydl-bow-cardigan',
    title: 'کاردیگان ظریف بافت ریز پاپیون مخملی مدل Rosalie',
    englishModel: 'MYDL Rosalie Bow Cardigan',
    brandName: 'MYDL Couture',
    categoryId: 'blouses',
    categoryLabel: 'بلوز و شومیز',
    image: bowCardiganSvg,
    gallery: [bowCardiganSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'بافت ریز و لطیف پاییزی با سه پاپیون مخملی ظریف در جلو و تن‌خور فری‌سایز راحت.',
    fullDescription:
      'کاردیگان نمونه Rosalie انتخابی نرم و دخترانه برای روزهای خنک سال است که با رنگ رز خاکستری و پاپیون‌های مخملی هم‌خانواده با پالت برند میدِل، روی پیراهن‌های سفید یا دامن تور به‌زیبایی می‌نشیند.',
    variants: [
      {
        id: 'rosalie-rose-free',
        label: 'رز پودری · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'رز پودری',
        colorHex: '#D8BAC3',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 2290000,
        originalPrice: 2600000,
        stock: 12,
        image: bowCardiganSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'الیاف نرم ضدحساسیت با بافت ریز' },
      { label: 'بستن لباس', value: 'بندهای پاپیون مخملی جلو' },
      { label: 'مناسب سایز', value: 'فری‌سایز تقریبی ۳۶ تا ۴۲' },
    ],
    faqs: [],
  },
  {
    id: 'mydl-pearl-headband',
    title: 'تل مخمل پاپیون‌دار مرواریدی دست‌دوز مدل Bijou',
    englishModel: 'MYDL Bijou Velvet Bow Band',
    brandName: 'MYDL Couture',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و تل',
    image: bowHeadbandSvg,
    gallery: [bowHeadbandSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'تل سر پفکی با روکش مخمل نرم، پاپیون ابریشمی برجسته و مرواریددوزی ظریف برای تکمیل استایل پرنسسی.',
    fullDescription:
      'اکسسوری نمونه Bijou تکمیل‌کننده پیراهن‌های تور و شومیزهای دانتل در عکاسی‌ها و مهمانی‌هاست. بدنه سبک و روکش لطیف داخلی از فشار پشت گوش جلوگیری می‌کند.',
    variants: [
      {
        id: 'bijou-ivory-std',
        label: 'مرواریدی عاجی · تک‌سایز',
        colorName: 'مرواریدی عاجی',
        colorHex: '#EEE2E6',
        optionGroupLabel: 'اندازه',
        optionValue: 'تک‌سایز استاندارد',
        price: 680000,
        stock: 18,
        image: bowHeadbandSvg,
      },
    ],
    specs: [
      { label: 'متریال (نمونه)', value: 'مخمل ابریشمی نرم، روبان ساتن و مروارید مصنوعی' },
      { label: 'نوع طراحی', value: 'پاپیون برجسته روی تاج تل' },
      { label: 'بسته‌بندی', value: 'کیسه پارچه‌ای لطیف نگه‌دارنده' },
    ],
    faqs: [],
  },
  {
    id: 'mydl-jacquard-robe',
    title: 'کت مجلسی ژاکارد برجسته دکمه مروارید مدل Serene',
    englishModel: 'MYDL Serene Jacquard Coat',
    brandName: 'MYDL Couture',
    categoryId: 'sets',
    categoryLabel: 'ست و کت‌دامن',
    image: jacquardCoatSvg,
    gallery: [jacquardCoatSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'کت بلند A-Line با پارچه ژاکارد گل‌برجسته شامپاینی، آستین پفی ظریف و کمربند پارچه‌ای هم‌رنگ.',
    fullDescription:
      'کت مجلسی نمونه Serene برای مراسم رسمی و استایل‌های باشکوه دخترانه طراحی شده است. بافت برجسته گل‌دار ژاکارد و فرم فون‌شونده پایین دامن، ظاهری کلاسیک و ماندگار خلق می‌کند.',
    variants: [
      {
        id: 'serene-champagne-36',
        label: 'بژ شامپاینی · سایز ۳۶ (S)',
        colorName: 'بژ شامپاینی',
        colorHex: '#E6D6C7',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 5850000,
        stock: 4,
        image: jacquardCoatSvg,
      },
      {
        id: 'serene-ivory-38',
        label: 'عاجی · سایز ۳۸ (M)',
        colorName: 'عاجی',
        colorHex: '#F5EFE9',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 5850000,
        stock: 3,
        image: jacquardCoatSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ژاکارد گل‌برجسته با آستر کامل ساتن' },
      { label: 'فرم برش', value: 'A-Line با کمربند هم‌رنگ و آستین پفی' },
      { label: 'قد لباس', value: '۱۱۰ سانتی‌متر' },
    ],
    sizeGuide: STANDARD_DRESS_SIZE_GUIDE,
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
