export type CategoryId =
  | 'all'
  | 'princess-dress'
  | 'sets'
  | 'blouses'
  | 'skirts'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه کالکشن‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های نمونه در فروشگاه میدِل',
  },
  {
    id: 'princess-dress',
    title: 'پیراهن پرنسسی',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های تور لایه‌ای، ساتن دوشس و طراحی‌های مجلسی دخترانه',
  },
  {
    id: 'sets',
    title: 'ست و کت‌دامن',
    shortTitle: 'ست‌ها',
    description: 'کت‌های تویید دکمه‌مروارید، ژاکارد مجلسی و استایل‌های پینترستی دو‌تکه',
  },
  {
    id: 'blouses',
    title: 'بلوز و شومیز',
    shortTitle: 'شومیز',
    description: 'شومیزهای دانتل فرانسوی، آستین پفی و بافت‌های پاپیونی لطیف',
  },
  {
    id: 'skirts',
    title: 'دامن و کرست',
    shortTitle: 'دامن',
    description: 'دامن‌های تور پلیسه‌ای، کمر ساتن و تاپ‌های کرستی مرواریددوزی',
  },
  {
    id: 'accessories',
    title: 'اکسسوری و تل',
    shortTitle: 'اکسسوری',
    description: 'تل‌های مخمل پاپیونی، روبان‌های ابریشمی و جزئیات دست‌دوز',
  },
];
