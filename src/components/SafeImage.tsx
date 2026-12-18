import { useState } from 'react';
import { Home } from 'lucide-react';
import { resolveAssetUrl } from '../utils/wpRuntime.ts';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function SafeImage({ src, alt, className = '', priority = false }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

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
      <img
        src={resolvedSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="eager"
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-[center_28%]"
      />
    </div>
  );
}
