import { useState, type ImgHTMLAttributes } from 'react';
import { Package } from 'lucide-react';

interface SafeImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  fallbackTitle?: string;
  objectPosition?: string;
  imageScale?: number;
}

export default function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  objectPosition,
  imageScale,
  style,
  loading = 'lazy',
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#F3F2EE] p-6 text-center text-[#666666] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="mb-2 h-7 w-7 stroke-[1.5] text-[#777777]" aria-hidden="true" />
        <span className="max-w-[16ch] text-xs font-medium text-[#666666]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={{
        objectPosition: objectPosition || undefined,
        transform: imageScale ? `scale(${imageScale})` : undefined,
        ...style,
      }}
      {...props}
    />
  );
}
