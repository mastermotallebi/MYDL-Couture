export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'mydl_couture',
  persianName: 'میدِل',
  latinName: 'MYDL Couture',
  domainTitle: 'طراحی، تولید و فروش آنلاین پوشاک زنانه و دخترانه',
  slogan: 'ظرافت، رؤیا و شکوه دخترانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی میدِل (MYDL Couture) — طراحی و تولید اختصاصی پوشاک زنانه و دخترانه با تمرکز بر لباس‌های پرنسسی، ظریف، رمانتیک و استایل‌های پینترستی همراه با تولید محتوای تصویری انحصاری.',
  previewNotice:
    'پیش‌نمایش طراحی میدِل؛ محصولات، قیمت‌ها، راهنمای سایز و موجودی‌ها نمایشی و نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/735257434_18182368087365181_7487110821263581187_n_b20b8eec.jpg`,
  palette: {
    primary: '#111111',
    primaryHover: '#2B2B2B',
    primarySoft: 'rgba(17, 17, 17, 0.08)',
    secondary: '#4A4A4A',
    background: '#FAFAFA',
    surface: '#FFFFFF',
    surfaceAlt: '#F2F2F2',
    text: '#111111',
    muted: '#666666',
    border: '#E5E5E5',
    dark: '#111111',
    darkElevated: '#1F1F1F',
  },
  searchKeywords: [
    'پیراهن پرنسسی',
    'ست کت تویید',
    'شومیز دانتل',
    'دامن تور پلیسه',
    'پیراهن ساتن',
    'تل پاپیونی مرواریدی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
