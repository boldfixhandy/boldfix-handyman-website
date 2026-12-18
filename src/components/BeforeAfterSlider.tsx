import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from './SafeImage.tsx';

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  title: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  title,
  beforeLabel = 'Before',
  afterLabel = 'After',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div
      data-testid="before-after-slider"
      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EFEAE0] border border-[#0F1B2D]/12 select-none"
    >
      {/* After Image (Full layer underneath) */}
      <SafeImage src={afterUrl} alt={`${title} — ${afterLabel}`} className="w-full h-full" />

      {/* Before Image (Clipped to left percentage) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <SafeImage src={beforeUrl} alt={`${title} — ${beforeLabel}`} className="w-full h-full" />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0B1F3A]/90 text-[#F9F7F2] text-[11px] font-semibold tracking-wide">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/95 text-[#0B1F3A] text-[11px] font-semibold tracking-wide border border-[#0F1B2D]/10">
        {afterLabel}
      </span>

      {/* Divider Line & Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(11,31,58,0.45)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0B1F3A] text-white border-2 border-white shadow-md flex items-center justify-center">
          <MoveHorizontal className="w-4 h-4 text-[#F5820D]" />
        </div>
      </div>

      {/* Accessible Range Input Overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        aria-label={`Compare before and after photos for ${title}`}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
      />
    </div>
  );
}
