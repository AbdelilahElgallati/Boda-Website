'use client';

import React from 'react';
import { BODA_LOCATION, TOPPINGS_DATA } from '@/lib/boda-data';
import { BUILDER_COPY } from '@/lib/copy';
import { useLanguage } from '../LanguageProvider';
import { Badge } from '../Badge';
import { CreationTicket } from './CreationTicket';
import type { CreationApi } from './useCreation';
import { cn } from '@/lib/utils';

interface CreationSummaryProps {
  variant: 'home' | 'studio';
  creation: CreationApi;
}

/** Live summary of the current creation. Studio variant owns its full card. */
export function CreationSummary({ variant, creation }: CreationSummaryProps) {
  const { lang } = useLanguage();
  const copy = BUILDER_COPY[lang];
  const { state, selectedBase, selectedSauce, totalSelected } = creation;

  const summaryRows = (
    <>
      <div className="flex items-center justify-between rounded-md bg-turquoise-soft border-2 border-navy px-4 py-3">
        <span className="font-body text-label-md text-on-turquoise-soft">{copy.glaceLabel}</span>
        <span className="font-headline text-body-md font-bold text-navy">
          {selectedBase.label[lang]}
        </span>
      </div>

      <div className="flex flex-col gap-2 rounded-md bg-lavender-soft border-2 border-navy px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="font-body text-label-md text-on-lavender-soft">
            {copy.toppingsLabel}
          </span>
          <span className="font-body text-label-sm text-navy tabular-nums">
            {state.toppings.length} / 2 {variant === 'home' ? copy.chosenSuffix : ''}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {state.toppings.length === 0 ? (
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {variant === 'home' ? copy.emptyToppingsHome : copy.emptyToppingsStudio}
            </span>
          ) : (
            state.toppings.map((tid) => {
              const tObj = TOPPINGS_DATA.find((t) => t.id === tid);
              return (
                <Badge
                  key={tid}
                  color={variant === 'home' ? 'cream' : 'lavenderSoft'}
                  border="navyThin"
                  className="px-3 py-1 text-label-sm text-navy lg:border"
                >
                  {tObj ? tObj.label[lang] : tid}
                </Badge>
              );
            })
          )}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-md bg-pink-soft border-2 border-navy px-4 py-3">
        <span className="font-body text-label-md text-on-pink-soft">{copy.sauceLabel}</span>
        <span className="font-headline text-body-md font-bold text-navy">
          {selectedSauce ? selectedSauce.label[lang] : copy.toChoose}
        </span>
      </div>
    </>
  );

  if (variant === 'home') {
    return (
      <div className="flex flex-col gap-4">
        <h3 className="font-headline text-headline-sm text-navy">{copy.summaryTitleHome}</h3>
        <div className="grid grid-cols-1 gap-3">{summaryRows}</div>
        <CreationTicket creation={creation} source="home-desktop" />
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-cream border-2 border-navy p-4 lg:p-6 sticker-shadow flex flex-col gap-3 lg:gap-4">
      <div className="flex items-center justify-between border-b border-navy/20 lg:border-b-2 lg:border-navy pb-2 lg:pb-3">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-navy">
          {copy.summaryTitleStudio}
        </h2>
        <Badge
          color="mango"
          border="navyThin"
          className="font-headline px-3 lg:px-3.5 py-0.5 lg:py-1 tabular-nums"
        >
          {totalSelected} / 4
        </Badge>
      </div>

      {/* Desktop detailed summary */}
      <div className="hidden lg:flex flex-col gap-3">{summaryRows}</div>

      {/* Mobile compact summary */}
      <div className="lg:hidden flex flex-col gap-1.5">
        <p className="font-body text-body-sm text-navy">
          <strong>{copy.mobileGlaceLabel}</strong> {selectedBase.label[lang]}
        </p>
        <p className="font-body text-body-sm text-navy">
          <strong>{copy.mobileTopLabel}</strong>{' '}
          {state.toppings.length > 0
            ? state.toppings
                .map((tid) => TOPPINGS_DATA.find((t) => t.id === tid)?.label[lang] || tid)
                .join(', ')
            : copy.toChoose}
        </p>
        <p className="font-body text-body-sm text-navy">
          <strong>{copy.mobileSauceLabel}</strong>{' '}
          {selectedSauce ? selectedSauce.label[lang] : copy.toChoose}
        </p>
      </div>

      <CreationTicket creation={creation} source="studio" />
    </div>
  );
}
