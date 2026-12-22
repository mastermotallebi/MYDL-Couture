import type { CategoryId } from './categories';

import heroCoutureImg from '../assets/images/hero_mydl_couture_banner_1797929621871.jpg';
import heroAtelierImg from '../assets/images/hero_mydl_atelier_campaign_1797929623076.jpg';
import princessTulleImg from '../assets/images/product_princess_tulle_dress_1797929621829.jpg';
import ivoryLaceBlouseImg from '../assets/images/product_ivory_lace_blouse_1797929621584.jpg';
import champagneSatinImg from '../assets/images/product_champagne_satin_gown_1797929623505.jpg';
import roseTweedSetImg from '../assets/images/product_rose_tweed_set_1797929622742.jpg';
import bowHeadbandSvg from '../assets/images/product_bow_headband.svg';
import tulleSkirtSvg from '../assets/images/product_tulle_skirt.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-princess',
    eyebrow: 'کالکشن اختصاصی میدِل',
    title: 'رؤیای پرنسسی در هر دوخت',
    subtitle: 'پیراهن‌های تور لایه‌ای، ساتن دوشس و جزئیات مرواریددوزی با ظرافت زنانه و استایل پینترستی',
    ctaLabel: 'مشاهده کالکشن Aurore',
    targetProductId: 'mydl-princess-tulle',
    image: heroCoutureImg,
    gradientBg: 'from-[#111111] via-[#1F1F1F] to-[#3A3A3A]',
  },
  {
    id: 'slide-atelier',
    eyebrow: 'آتلیه طراحی و تولید',
    title: 'ست‌های رمانتیک و پینترستی',
    subtitle: 'کت‌های تویید دکمه‌مروارید، شومیزهای دانتل فرانسوی و عکاسی اختصاصی هر کالکشن',
    ctaLabel: 'کشف ست‌ها و کت‌دامن',
    targetCategory: 'sets',
    image: heroAtelierImg,
    gradientBg: 'from-[#141414] via-[#262626] to-[#404040]',
  },
  {
    id: 'slide-satin',
    eyebrow: 'طراحی مجلسی ظریف',
    title: 'درخشش آرام ساتن شامپاینی',
    subtitle: 'پیراهن Céleste با برش کرستی و پاپیون برجسته روی کمر برای درخشش در مهمانی‌های خاص',
    ctaLabel: 'بررسی مدل Céleste',
    targetProductId: 'mydl-champagne-satin',
    image: champagneSatinImg,
    gradientBg: 'from-[#0D0D0D] via-[#222222] to-[#3F3F3F]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-princess',
    tag: 'رمانتیک و رویایی',
    title: 'پیراهن‌های پرنسسی',
    subtitle: 'تور لطیف و ساتن دوشس',
    categoryId: 'princess-dress',
    image: princessTulleImg,
    surfaceGradient: 'from-[#111111] via-[#212121] to-[#3B3B3B]',
  },
  {
    id: 'quad-sets',
    tag: 'استایل پینترستی',
    title: 'ست و کت‌دامن تویید',
    subtitle: 'هماهنگی ظریف دو‌تکه',
    categoryId: 'sets',
    image: roseTweedSetImg,
    surfaceGradient: 'from-[#171717] via-[#262626] to-[#454545]',
  },
  {
    id: 'quad-blouses',
    tag: 'بافت و دانتل',
    title: 'بلوز و شومیز دخترانه',
    subtitle: 'یقه پاپیونی و آستین پفی',
    categoryId: 'blouses',
    image: ivoryLaceBlouseImg,
    surfaceGradient: 'from-[#141414] via-[#292929] to-[#484848]',
  },
  {
    id: 'quad-accessories',
    tag: 'جزئیات دست‌دوز',
    title: 'تل پاپیونی و اکسسوری',
    subtitle: 'مروارید و روبان مخملی',
    categoryId: 'accessories',
    image: bowHeadbandSvg,
    surfaceGradient: 'from-[#121212] via-[#232323] to-[#3E3E3E]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-aurore', name: 'Aurore Line', subtitle: 'پیراهن‌های تور پرنسسی' },
  { id: 'c-celeste', name: 'Céleste Silk', subtitle: 'ساتن دوشس و مجلسی' },
  { id: 'c-colette', name: 'Colette Tweed', subtitle: 'ست‌های کلاسیک دخترانه' },
  { id: 'c-camille', name: 'Camille Lace', subtitle: 'دانتل و گیپور فرانسوی' },
  { id: 'c-etoile', name: 'Étoile Tulle', subtitle: 'دامن‌های پلیسه‌ای لطیف' },
  { id: 'c-bijou', name: 'Bijou Atelier', subtitle: 'تل پاپیونی و مروارید' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-pearl', name: 'Pearl Detail', subtitle: 'مرواریددوزی و دست‌دوزی' },
  { id: 'c-ribbon', name: 'Velvet Ribbon', subtitle: 'روبان‌های مخملی ظریف' },
  { id: 'c-blush', name: 'Blush Palette', subtitle: 'رنگ‌بندی ملایم و پینترستی' },
  { id: 'c-atelier', name: 'Custom Fit', subtitle: 'الگوسازی و دوخت دقیق' },
  { id: 'c-studio', name: 'Visual Studio', subtitle: 'عکاسی و فیلم اختصاصی' },
  { id: 'c-serene', name: 'Serene Knit', subtitle: 'بافت و کت‌های فصلی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dresses',
    title: 'پیراهن‌های پرنسسی و مجلسی',
    subtitle: 'ترکیب تور لایه‌ای، ساتن لطیف و جزئیات مروارید',
    categoryId: 'princess-dress',
    image: princessTulleImg,
  },
  {
    id: 'spot-skirts',
    title: 'دامن‌های پلیسه و کرست ظریف',
    subtitle: 'قطعات کاربردی برای ساختن استایل‌های پینترستی',
    categoryId: 'skirts',
    image: tulleSkirtSvg,
  },
];
