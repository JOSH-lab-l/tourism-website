import { siteConfig } from '../config/siteConfig';

interface BrandMarkProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Modular temporary text-based brand mark for KTH Tours.
 * Once the official logo asset is ready, set `siteConfig.brand.logoUrl`
 * and this component will render it automatically without layout redesign.
 */
export function BrandMark({ tone = 'dark', className = '' }: BrandMarkProps) {
  const { logoUrl, logoAlt, name } = siteConfig.brand;

  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={logoAlt}
        className={`h-8 w-auto object-contain shrink-0 ${className}`}
      />
    );
  }

  return (
    <span
      className={`font-display text-2xl font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${
        tone === 'light' ? 'text-[#FAF7F1]' : 'text-[#163024]'
      } ${className}`}
    >
      {name}
    </span>
  );
}
