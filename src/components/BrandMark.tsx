import React, { useState } from 'react';
import { Package } from 'lucide-react';

export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative shrink-0 rounded-xl bg-gradient-to-br from-[#EEF0FF] to-[#E2E6FF] border border-[#3B38EC]/15 flex items-center justify-center shadow-xs"
    >
      <svg
        width={Math.round(size * 0.66)}
        height={Math.round(size * 0.66)}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M16 3L27 7.5V15.5C27 22.1 22.2 27.6 16 29.5C9.8 27.6 5 22.1 5 15.5V7.5L16 3Z"
          fill="#FFFFFF"
          stroke="#3B38EC"
          strokeWidth="2"
        />
        <path
          d="M9.5 14.5L16 11L22.5 14.5L16 18L9.5 14.5Z"
          fill="#3B38EC"
        />
        <path
          d="M11 19.5C12.8 21 14.4 21.8 16 22.4C17.6 21.8 19.2 21 21 19.5"
          stroke="#FF5A36"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle, ...rest }: SafeImageProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-indigo-50 text-slate-400 p-3 text-center ${className}`}
      >
        <Package className="w-6 h-6 text-[#3B38EC]/50 mb-1" />
        {fallbackTitle && (
          <span className="text-[11px] font-medium text-slate-500 line-clamp-2">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
      {...rest}
    />
  );
}
