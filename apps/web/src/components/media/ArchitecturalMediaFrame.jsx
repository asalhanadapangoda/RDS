import { buildCloudinaryImageUrl } from '@rds/shared';
import { Building2, Compass, Layers } from 'lucide-react';

/**
 * Renders verified Cloudinary photography/video with explicit aspect ratios (CLS=0),
 * or an honest architectural engineering/interior placeholder when approved media
 * has not yet been uploaded — never showing fake stock/AI imagery as real RDS sites.
 */
export default function ArchitecturalMediaFrame({
  media = null,
  alt = '',
  title = '',
  subtitle = '',
  badge = '',
  aspect = 'aspect-[16/10]',
  variant = 'rds',
  priority = false,
  className = '',
  width = 1200,
}) {
  const secureUrl = media?.secureUrl;
  const isVideo = media?.resourceType === 'video';

  if (secureUrl && !isVideo) {
    const src = buildCloudinaryImageUrl(secureUrl, { width, quality: 'auto', format: 'auto' });
    return (
      <div className={`relative overflow-hidden bg-[#17191D] ${aspect} ${className}`}>
        <img
          src={src}
          alt={media.altText || alt || title}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          width={media.width || width}
          height={media.height || Math.round(width * 0.625)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {badge ? (
          <span className="absolute top-4 left-4 bg-[#17191D]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
            {badge}
          </span>
        ) : null}
      </div>
    );
  }

  if (secureUrl && isVideo) {
    return (
      <div className={`relative overflow-hidden bg-[#17191D] ${aspect} ${className}`}>
        <video
          src={secureUrl}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const isAvelora = variant === 'avelora';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden border p-6 sm:p-8 ${aspect} ${
        isAvelora
          ? 'border-[#D8CEC0] bg-gradient-to-br from-[#EAE2D6] via-[#F7F3EC] to-[#E2D6C5] text-[#261E19]'
          : 'bg-architectural-grid-dark border-[#2E343E] bg-[#1B212A] text-white'
      } ${className}`}
    >
      {/* Architectural Blueprint Geometry Overlay */}
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${
          isAvelora ? 'opacity-20' : 'opacity-25'
        }`}
        viewBox="0 0 600 375"
        preserveAspectRatio="none"
      >
        <line
          x1="40"
          y1="310"
          x2="560"
          y2="310"
          stroke={isAvelora ? '#6E4F3A' : '#A7ADB4'}
          strokeWidth="1"
        />
        <path
          d="M70 310 V140 L300 72 L530 140 V310"
          fill="none"
          stroke={isAvelora ? '#6E4F3A' : '#D4AF37'}
          strokeWidth="1.25"
        />
        <path
          d="M145 310 V120 M220 310 V96 M300 310 V72 M380 310 V96 M455 310 V120"
          fill="none"
          stroke={isAvelora ? '#9C8E80' : '#4C6480'}
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />
        <path
          d="M70 215 H530"
          fill="none"
          stroke={isAvelora ? '#B8924A' : '#A7ADB4'}
          strokeWidth="0.8"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="relative z-10 flex items-start justify-between gap-4">
        <span
          className={`inline-flex items-center gap-2 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase ${
            isAvelora
              ? 'border border-[#6E4F3A]/30 bg-[#FCFBF8]/80 text-[#6E4F3A]'
              : 'border border-[#D4AF37]/40 bg-[#17191D]/80 text-[#D4AF37]'
          }`}
        >
          {isAvelora ? <Layers className="h-3.5 w-3.5" /> : <Compass className="h-3.5 w-3.5" />}
          {badge || (isAvelora ? 'Avelora Portfolio' : 'Verified Engineering Record')}
        </span>
        <Building2 className={`h-5 w-5 ${isAvelora ? 'text-[#6E4F3A]/70' : 'text-[#A7ADB4]/70'}`} />
      </div>

      <div className="relative z-10 mt-auto">
        {title ? (
          <p
            className={`font-heading text-lg font-semibold tracking-tight sm:text-xl ${
              isAvelora ? 'text-[#261E19]' : 'text-white'
            }`}
          >
            {title}
          </p>
        ) : null}
        <p
          className={`mt-1 text-xs tracking-wide ${
            isAvelora ? 'text-[#63564B]' : 'text-[#A7ADB4]'
          }`}
        >
          {subtitle || 'Approved site photography managed via RDS Media Library'}
        </p>
      </div>
    </div>
  );
}
