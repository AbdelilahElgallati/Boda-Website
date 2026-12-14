'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { IceCreamCone } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BodaImageProps {
  src: string;
  alt: string;
  /** Sizing, rounding, borders and shadows of the image frame. */
  className?: string;
  fallbackLabel?: string;
  /** Marks the image as priority (preloaded, above the fold). */
  priority?: boolean;
  /** Next.js image sizes hint, e.g. "(max-width: 768px) 100vw, 50vw". */
  sizes?: string;
}

export function BodaImage({
  src,
  alt,
  className,
  fallbackLabel,
  priority = false,
  sizes,
}: BodaImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-turquoise-soft via-cream to-pink-soft text-navy p-6 text-center',
          className
        )}
      >
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-mango border-2 border-navy sticker-shadow">
          <IceCreamCone className="w-6 h-6 text-on-mango" aria-hidden="true" />
        </span>
        <span className="font-headline text-body-md font-bold text-navy max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden isolate bg-light-surface-container-low',
        className
      )}
    >
      {!loaded && (
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-turquoise-soft via-cream to-pink-soft"
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes ?? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
        className={cn(
          'object-cover transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0'
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
