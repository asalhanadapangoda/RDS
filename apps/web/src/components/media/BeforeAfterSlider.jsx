import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { buildCloudinaryImageUrl } from '@rds/shared';

export default function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeLabel = 'Before',
  afterLabel = 'After',
  caption = '',
}) {
  const [position, setPosition] = useState(50);

  if (!beforeUrl || !afterUrl) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--brand-border)] bg-[#17191D] select-none">
        <img
          src={buildCloudinaryImageUrl(afterUrl, { width: 1400 })}
          alt={afterLabel}
          className="h-full w-full object-cover"
          loading="lazy"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={buildCloudinaryImageUrl(beforeUrl, { width: 1400 })}
            alt={beforeLabel}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#D4AF37]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37] bg-[#17191D] text-[#D4AF37] shadow">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <span className="pointer-events-none absolute top-4 left-4 bg-[#17191D]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 bg-[#17191D]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
          {afterLabel}
        </span>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      {caption ? <p className="text-xs text-[var(--brand-text-muted)]">{caption}</p> : null}
    </div>
  );
}
