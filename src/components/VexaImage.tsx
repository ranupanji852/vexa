import React, { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

interface VexaImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  fallbackClassName?: string;
}

export function VexaImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackClassName = '',
  ...props
}: VexaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#350513] via-[#1c020a] to-[#0e0105] text-white/80 p-3 text-center ${fallbackClassName || className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'VexaGame'}
      >
        <Gamepad2 className="w-6 h-6 text-[#EC1F3E] mb-1 shrink-0" />
        {(fallbackLabel || alt) && (
          <span className="text-[11px] font-semibold leading-tight line-clamp-2">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || ''}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...props}
    />
  );
}
