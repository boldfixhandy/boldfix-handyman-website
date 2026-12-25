import { useState } from 'react';
import { Home } from 'lucide-react';
import { resolveAssetUrl } from '../utils/wpRuntime.ts';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
}

const WEBP_800_IMAGES = new Set([
  'tv_bracket_clean',
  'boldfix_carpentry_enhanced_1797455523228',
  'boldfix_hero_enhanced_1797455522375',
  'boldfix_kitchen_hood_enhanced_1797455523829',
  'boldfix_shower_cabin_enhanced_1797455525144',
  'boldfix_smartlock_enhanced_1797455524167',
  'boldfix_solar_electrical_enhanced_1797455525828',
  'fluted_wall_finished_1797489593513',
  'fluted_wall_framing_1797489589938',
  'mercy_corps_paint_1797489564737',
  'office_painting_team_1797489565317',
  'office_wall_putty_1797489563603',
  'tv_mounting_finished_1797490301860',
  'wall_putty_skimming_1797490303670',
]);

const CONVERTED_LOCAL_BASES = new Map<string, { fullWidth: number; has800: boolean }>([
  ...Array.from(WEBP_800_IMAGES).map((name): [string, { fullWidth: number; has800: boolean }] => [
    `/src/assets/images/${name}`,
    { fullWidth: 1200, has800: true },
  ]),
  ['/src/assets/images/curtain_track_4x3', { fullWidth: 576, has800: false }],
  ['/src/assets/images/framed_art_4x3', { fullWidth: 576, has800: false }],
  ['/src/assets/images/framed_art_square', { fullWidth: 576, has800: false }],
  ['/assets/aistudio/photo_18_2026-12-17_00-04-15_d58d800a', { fullWidth: 576, has800: false }],
  ['/assets/aistudio/photo_2026-08-21_01-28-30_192a66f8', { fullWidth: 836, has800: false }],
  ['/assets/aistudio/photo_16_2026-12-17_00-04-15_bcebe58a', { fullWidth: 576, has800: false }],
  ['/assets/aistudio/photo_16_2026-12-17_00-05-25_16e95dcd', { fullWidth: 576, has800: false }],
  ['/assets/aistudio/photo_17_2026-12-17_00-04-15_0033fd1c', { fullWidth: 576, has800: false }],
  ['/assets/aistudio/photo_17_2026-12-17_00-05-25_1f35fa4e', { fullWidth: 576, has800: false }],
  ['/assets/aistudio/photo_39_2026-12-17_00-04-15_fdb18ebd', { fullWidth: 750, has800: false }],
]);

function getWebpSrcSet(src?: string): string | null {
  if (!src) return null;
  const base = src.replace(/\.(jpg|jpeg|png)$/i, '');
  const meta = CONVERTED_LOCAL_BASES.get(base);
  if (!meta) return null;

  const entries = [`${resolveAssetUrl(`${base}-480w.webp`)} 480w`];
  if (meta.has800) {
    entries.push(`${resolveAssetUrl(`${base}-800w.webp`)} 800w`);
  }
  entries.push(`${resolveAssetUrl(`${base}.webp`)} ${meta.fullWidth}w`);
  return entries.join(', ');
}

export function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = 'object-[center_28%]',
  priority = false,
  width,
  height,
  sizes = '(min-width: 1024px) 420px, (min-width: 640px) 340px, 90vw',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);
  const webpSrcSet = getWebpSrcSet(src);

  if (!resolvedSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE3D5] via-[#F2EDE3] to-[#E2D9C8] text-[#0B1F3A]/70 p-6 ${className}`}
      >
        <Home className="w-8 h-8 mb-2 stroke-[1.5]" aria-hidden="true" />
        <span className="text-xs font-medium text-center max-w-[180px] text-[#0B1F3A]/80">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAE3D5] ${className}`}>
      <picture className="block w-full h-full">
        {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
        <img
          src={resolvedSrc}
          alt={alt}
          width={width}
          height={height}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
