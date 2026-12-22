import type { CategoryId } from './categories';

import princessTulleImg from '../assets/images/product_princess_tulle_dress_1797929621829.jpg';
import champagneSatinImg from '../assets/images/product_champagne_satin_gown_1797929623505.jpg';
import roseTweedSetImg from '../assets/images/product_rose_tweed_set_1797929622742.jpg';
import ivoryLaceBlouseImg from '../assets/images/product_ivory_lace_blouse_1797929621584.jpg';
import tulleSkirtSvg from '../assets/images/product_tulle_skirt.svg';
import pearlCorsetSvg from '../assets/images/product_pearl_corset.svg';
import bowCardiganSvg from '../assets/images/product_bow_cardigan.svg';
import bowHeadbandSvg from '../assets/images/product_bow_headband.svg';

export type StoryIconKey =
  | 'crown'
  | 'sparkles'
  | 'bow'
  | 'lace'
  | 'skirt'
  | 'corset'
  | 'knit'
  | 'guide';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-princess',
    title: 'پرنسسی',
    icon: 'crown',
    coverImage: princessTulleImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن تور لایه‌ای مدل Aurore',
        caption: 'بالاتنه مرواریددوزی و بندهای روبانی پاپیون‌دار با ایستایی لطیف و رویایی.',
        accentLabel: 'کالکشن ویژه',
        targetProductId: 'mydl-princess-tulle',
        gradientClass: 'from-[#111111] via-[#262626] to-[#171717]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز دقیق',
        caption: 'امکان بررسی جدول سایزبندی نمونه و انتخاب رنگ صورتی بلاش یا عاجی پیش از ثبت.',
        accentLabel: 'راهنمای سایز',
        targetProductId: 'mydl-princess-tulle',
        gradientClass: 'from-[#141414] via-[#2B2B2B] to-[#111111]',
      },
    ],
  },
  {
    id: 'story-satin',
    title: 'ساتن دوشس',
    icon: 'sparkles',
    coverImage: champagneSatinImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'درخشش ملایم مدل Céleste',
        caption: 'یقه دراپه کلاسیک، کمر کرستی خوش‌فرم و پاپیون برجسته روی خط کمر.',
        accentLabel: 'مجلسی ظریف',
        targetProductId: 'mydl-champagne-satin',
        gradientClass: 'from-[#121212] via-[#2A2A2A] to-[#171717]',
      },
    ],
  },
  {
    id: 'story-tweed',
    title: 'ست تویید',
    icon: 'bow',
    coverImage: roseTweedSetImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست دو‌تکه Colette با دکمه مروارید',
        caption: 'ترکیب کت کوتاه رز داستی و دامن تور عاجی مناسب استایل‌های پینترستی.',
        accentLabel: 'استایل دو‌تکه',
        targetProductId: 'mydl-rose-tweed-set',
        gradientClass: 'from-[#111111] via-[#282828] to-[#191919]',
      },
    ],
  },
  {
    id: 'story-lace',
    title: 'دانتل ظریف',
    icon: 'lace',
    coverImage: ivoryLaceBlouseImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شومیز فرانسوی مدل Camille',
        caption: 'آستین پفی ظریف، یقه پیترپن حاشیه‌دوزی و بند مخملی لطیف.',
        accentLabel: 'استایل روزانه',
        targetProductId: 'mydl-ivory-lace-blouse',
        gradientClass: 'from-[#141414] via-[#2E2E2E] to-[#181818]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن تور',
    icon: 'skirt',
    coverImage: tulleSkirtSvg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'ریزپلیسه‌های لطیف مدل Étoile',
        caption: 'کمربند ساتن پاپیون‌دار با حرکت سبک و مناسب ست شدن با شومیز و کت.',
        accentLabel: 'دامن و کرست',
        targetProductId: 'mydl-tiered-tulle-skirt',
        gradientClass: 'from-[#111111] via-[#252525] to-[#161616]',
      },
    ],
  },
  {
    id: 'story-corset',
    title: 'کرست مروارید',
    icon: 'corset',
    coverImage: pearlCorsetSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'تاپ کرستی مدل Fleur',
        caption: 'یقه قلبی حاشیه‌دوزی‌شده با مروارید و بندهای روبانی روی شانه.',
        accentLabel: 'طراحی اختصاصی',
        targetProductId: 'mydl-pearl-corset-top',
        gradientClass: 'from-[#121212] via-[#292929] to-[#171717]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت پاپیونی',
    icon: 'knit',
    coverImage: bowCardiganSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'کاردیگان لطیف مدل Rosalie',
        caption: 'بافت ریز رز پودری با سه پاپیون مخملی جلو و تن‌خور فری‌سایز.',
        accentLabel: 'کالکشن پاییز',
        targetProductId: 'mydl-bow-cardigan',
        gradientClass: 'from-[#141414] via-[#272727] to-[#111111]',
      },
    ],
  },
  {
    id: 'story-accessory',
    title: 'تل پاپیونی',
    icon: 'guide',
    coverImage: bowHeadbandSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'تل مخمل مرواریدی دست‌دوز Bijou',
        caption: 'لمس پایانی برای تکمیل استایل پرنسسی و عکاسی‌های خاص میدِل.',
        accentLabel: 'اکسسوری',
        targetProductId: 'mydl-pearl-headband',
        gradientClass: 'from-[#121212] via-[#2A2A2A] to-[#111111]',
      },
    ],
  },
];
