import { useState } from 'react';
import { Scale } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0E1F36] via-[#162B47] to-[#0A111C] text-[#E5E9F0] p-6 text-center ${className}`}
      >
        <Scale className="w-8 h-8 text-[#C49B63] mb-3 opacity-90" aria-hidden="true" />
        <p className="font-editorial text-lg text-white/95 max-w-xs">
          {fallbackTitle || 'مكتب المحامي زايد سعد للمحاماة'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
