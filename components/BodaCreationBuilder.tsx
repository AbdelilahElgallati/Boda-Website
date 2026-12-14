'use client';

import React from 'react';
import { RotateCcw } from 'lucide-react';
import { BUILDER_COPY } from '@/lib/copy';
import { useLanguage } from './LanguageProvider';
import { Badge } from './Badge';
import { SectionHeader } from './SectionHeader';
import { useCreation } from './creation/useCreation';
import { CreationPreview } from './creation/CreationPreview';
import { CreationSummary } from './creation/CreationSummary';
import { CreationSteps } from './creation/CreationSteps';
import { MobileBuilder } from './creation/MobileBuilder';

interface BodaCreationBuilderProps {
  variant: 'home' | 'studio';
}

/**
 * "Ta Création BODA" builder.
 *
 * The state lives in components/creation/useCreation.ts and the UI is split
 * across components/creation/: preview, desktop steps, summary and mobile
 * layouts. This component only orchestrates the two page variants.
 */
export function BodaCreationBuilder({ variant }: BodaCreationBuilderProps) {
  const { lang } = useLanguage();
  const copy = BUILDER_COPY[lang];
  const creation = useCreation();

  if (variant === 'studio') {
    return (
      <main id="contenu" className="bg-mango-soft border-b-2 border-navy">
        {/* Top Studio Banner */}
        <section className="max-w-[1320px] mx-auto px-5 lg:px-page-margin pt-6 lg:pt-gutter-2xl pb-4 lg:pb-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 lg:gap-gutter-lg lg:border-b-2 lg:border-navy lg:pb-gutter-lg">
            <div className="flex flex-col gap-2 lg:gap-3 w-full lg:w-auto">
              <div className="flex items-center justify-between lg:justify-start gap-3">
                <Badge color="turquoise">
                  <span className="lg:hidden">{copy.formulaBadge}</span>
                  <span className="hidden lg:inline">{copy.studioTag}</span>
                </Badge>
                <span dir="rtl" className="font-arabic text-arabic-accent text-navy">
                  اختار(ي)
                </span>
              </div>
              <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-navy">
                {copy.studioHeading}
              </h1>
            </div>

            <div className="hidden lg:flex items-center gap-3 rounded-full bg-cream border-2 border-navy px-6 py-3 sticker-shadow">
              <span className="font-body text-label-md text-navy">{copy.formulaLabel}</span>
              <span className="font-headline text-headline-sm text-navy">{copy.formulaBadge}</span>
            </div>
          </div>
        </section>

        {/* Studio Workspace */}
        <section className="max-w-[1320px] mx-auto px-5 lg:px-page-margin pb-10 lg:pb-section">
          <div className="grid grid-cols-12 gap-6 lg:gap-gutter-xl items-start">
            {/* Left Column: Preview, mobile steps, summary */}
            <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-5 lg:gap-gutter-lg">
              <CreationPreview variant="studio" creation={creation} />
              <MobileBuilder variant="studio" creation={creation} />
              <CreationSummary variant="studio" creation={creation} />
            </div>

            {/* Right Column: Desktop 3-step selector */}
            <div className="hidden lg:flex col-span-7 flex-col gap-gutter-xl">
              <CreationSteps variant="studio" creation={creation} />
            </div>
          </div>
        </section>
      </main>
    );
  }

  // HOME VARIANT
  return (
    <section id="creation" className="py-10 lg:py-section bg-lavender-soft border-b-2 border-navy">
      <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-5 lg:gap-gutter-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 lg:gap-gutter-lg">
          <SectionHeader
            badge={copy.formulaBadge}
            badgeColor="lavender"
            accent="اختار(ي)"
            accentHiddenOnMobile
            title={copy.homeHeading}
            className="gap-2 lg:gap-3"
          />

          {/* Selection Progress Pill (Desktop) */}
          <div className="hidden lg:flex items-center gap-3 rounded-full bg-cream border-2 border-navy px-5 py-3 sticker-shadow">
            <span className="font-body text-label-md text-navy">{copy.progressLabel}</span>
            <span className="font-headline text-headline-sm text-navy tabular-nums">
              {creation.totalSelected} / 4
            </span>
            <button
              type="button"
              onClick={creation.reset}
              className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-high border border-navy px-3 py-1 font-body text-label-sm text-navy hover:bg-mango transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.resetLabel}</span>
            </button>
          </div>
        </div>

        {/* Mobile Compact Builder Card */}
        <MobileBuilder variant="home" creation={creation} />

        {/* Desktop Interactive 2-Column Builder Workspace */}
        <div className="hidden lg:grid grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Preview + Summary (sticky) */}
          <div className="col-span-5 rounded-lg bg-cream border-2 border-navy p-gutter-xl sticker-shadow-lg flex flex-col gap-gutter-lg sticky top-24">
            <CreationPreview variant="home" creation={creation} />
            <CreationSummary variant="home" creation={creation} />
          </div>

          {/* Right Column: 3-Step Selector Controls */}
          <div className="col-span-7 flex flex-col gap-gutter-lg">
            <CreationSteps variant="home" creation={creation} />
          </div>
        </div>
      </div>
    </section>
  );
}
