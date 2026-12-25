import { resolveAssetUrl } from '../utils/wpRuntime.ts';

interface BoldfixLogoProps {
  variant?: 'on-light' | 'on-dark' | 'light' | 'dark';
  className?: string;
}

const LOGO_BASE = '/assets/aistudio/photo_2026-08-21_01-28-30_192a66f8';

export function BoldfixLogo({ variant = 'on-light', className = '' }: BoldfixLogoProps) {
  const isDarkSurface = variant === 'on-dark' || variant === 'light';
  const logoJpg = resolveAssetUrl(`${LOGO_BASE}.jpg`);
  const logoWebp = resolveAssetUrl(`${LOGO_BASE}-480w.webp`);

  const imgEl = (
    <picture>
      <source type="image/webp" srcSet={logoWebp} />
      <img
        src={logoJpg}
        alt="Boldfix Handyman Services"
        width={836}
        height={334}
        decoding="async"
        className={
          isDarkSurface
            ? 'h-9 sm:h-10 w-auto object-contain block'
            : 'h-9 sm:h-11 w-auto object-contain block'
        }
      />
    </picture>
  );

  if (isDarkSurface) {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm shrink-0 ${className}`}
      >
        {imgEl}
      </span>
    );
  }

  return <span className={`inline-flex items-center shrink-0 ${className}`}>{imgEl}</span>;
}
