import { useState } from 'react';
import { Cpu } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function PortfolioImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Hardware Prototype',
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1C38] via-[#12294D] to-[#1A3968] p-6 text-center text-white ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 360 180"
          className="mb-3 h-28 w-full max-w-[300px] text-blue-200/90"
          fill="none"
        >
          <rect x="14" y="54" width="84" height="72" rx="8" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" fill="rgba(255,255,255,0.06)" />
          <text x="56" y="88" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="monospace">SENSORS</text>
          <text x="56" y="104" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="sans-serif">Env. Monitoring</text>

          <line x1="98" y1="90" x2="136" y2="90" stroke="#60A5FA" strokeWidth="1.8" strokeDasharray="4 3" />
          <polygon points="136,86 144,90 136,94" fill="#60A5FA" />

          <rect x="144" y="44" width="96" height="92" rx="10" stroke="#93C5FD" strokeWidth="1.8" fill="rgba(37,99,235,0.2)" />
          <text x="192" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="monospace">MCU</text>
          <text x="192" y="100" textAnchor="middle" fill="#DBEAFE" fontSize="9" fontFamily="sans-serif">Processing</text>

          <line x1="240" y1="90" x2="274" y2="90" stroke="#60A5FA" strokeWidth="1.8" strokeDasharray="4 3" />
          <polygon points="274,86 282,90 274,94" fill="#60A5FA" />

          <rect x="282" y="54" width="66" height="72" rx="8" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" fill="rgba(255,255,255,0.06)" />
          <text x="315" y="88" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="monospace">ALERT</text>
          <text x="315" y="104" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="sans-serif">Early Warning</text>
        </svg>

        <div className="flex items-center gap-2 text-xs font-semibold text-blue-100">
          <Cpu className="h-4 w-4 text-blue-300" aria-hidden="true" />
          <span>{fallbackTitle}</span>
        </div>
        <p className="mt-1 text-[11px] text-blue-200/80">
          Hardware prototype photograph pending upload
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
