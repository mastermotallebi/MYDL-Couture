import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 select-none overflow-hidden ${
          isLightText
            ? 'bg-white rounded-xl px-1.5 py-0.5 shadow-sm'
            : 'bg-white rounded-xl px-1.5 py-0.5 border border-[var(--brand-border)]'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={`${BRAND.persianName} — ${BRAND.latinName}`}
          className={`w-auto object-contain block ${
            compact ? 'h-9' : 'h-11'
          }`}
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
              isLightText ? 'text-neutral-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
