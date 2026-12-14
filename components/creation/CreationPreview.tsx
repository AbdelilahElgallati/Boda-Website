'use client';

import React from 'react';
import { BODA_IMAGES } from '@/lib/boda-data';
import { BUILDER_COPY } from '@/lib/copy';
import { useLanguage } from '../LanguageProvider';
import { BodaImage } from '../BodaImage';
import { Badge } from '../Badge';
import type { CreationApi } from './useCreation';
import { cn } from '@/lib/utils';

interface CreationPreviewProps {
  variant: 'home' | 'studio';
  creation: CreationApi;
}

/** Live photo preview of the creation, with the base/sauce sticker overlays. */
export function CreationPreview({ variant, creation }: CreationPreviewProps) {
  const { lang } = useLanguage();
  const copy = BUILDER_COPY[lang];
  const { selectedBase, selectedSauce } = creation;

  if (variant === 'studio') {
    return (
      <div className="relative rounded-lg lg:rounded-xl bg-cream border-2 border-navy p-3 lg:p-4 sticker-shadow lg:sticker-shadow-lg">
        <BodaImage
          src={BODA_IMAGES.heroSoftServe}
          alt="Aperçu de ta création glacée BODA"
          className="w-full h-56 lg:h-[420px] object-cover rounded-md lg:rounded-lg border-2 border-navy"
        />
        <div className="absolute top-5 left-5 lg:top-8 lg:left-8">
          <Badge
            color="turquoise"
            shadow
            className="px-3 lg:px-4 py-1 lg:py-1.5 text-label-sm lg:text-label-md sticker-tilt"
          >
            1× {selectedBase.label[lang]}
          </Badge>
        </div>
        <div className="absolute bottom-5 right-5 lg:bottom-8 lg:right-8">
          <Badge
            color="pink"
            shadow
            className="px-3 lg:px-4 py-1 lg:py-1.5 text-label-sm lg:text-label-md sticker-tilt"
          >
            {copy.sauceBadgePrefix}{' '}
            {selectedSauce ? selectedSauce.label[lang] : copy.toChoose}
          </Badge>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-md border-2 border-navy bg-mango-soft">
      <BodaImage
        src={BODA_IMAGES.creationPistacheCup}
        alt="Aperçu de ta création BODA"
        className="w-full h-80 object-cover"
      />
      <div className="absolute top-4 left-4">
        <Badge color="turquoise" shadow className="px-4 py-1.5 text-label-md sticker-tilt">
          {copy.baseBadgePrefix} {selectedBase.label[lang]}
        </Badge>
      </div>
      <div className="absolute bottom-4 right-4">
        <Badge color="cream" arabic className="px-4 py-1.5 sticker-tilt">
          بوظة
        </Badge>
      </div>
    </div>
  );
}

export function previewColumnClassName(variant: 'home' | 'studio') {
  return cn(
    'flex flex-col gap-5 lg:gap-gutter-lg',
    variant === 'studio' && 'lg:sticky lg:top-24'
  );
}
