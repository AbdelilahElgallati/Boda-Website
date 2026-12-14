'use client';

import React from 'react';
import { Check, RotateCcw, Store } from 'lucide-react';
import { BODA_LOCATION, TOPPINGS_DATA } from '@/lib/boda-data';
import { BUILDER_COPY } from '@/lib/copy';
import { useLanguage } from '../LanguageProvider';
import { track } from '@/lib/analytics';
import type { CreationApi } from './useCreation';

interface CreationTicketProps {
  creation: CreationApi;
  /** Where the ticket is rendered, for analytics segmentation. */
  source: 'studio' | 'home-desktop' | 'home-mobile';
}

/** Order ticket + counter actions shared by the studio and home builders. */
export function CreationTicket({ creation, source }: CreationTicketProps) {
  const { lang } = useLanguage();
  const copy = BUILDER_COPY[lang];
  const { state, selectedBase, selectedSauce, ticketShown, setTicketShown, reset } = creation;

  return (
    <>
      {ticketShown && (
        <div className="rounded-md bg-turquoise-soft border-2 border-navy p-3 flex items-start gap-2.5">
          <Check className="w-5 h-5 text-on-turquoise-soft shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <span className="font-headline text-label-lg text-navy">
              {selectedBase.label[lang]}
              {state.toppings.length > 0
                ? ` + ${state.toppings
                    .map((tid) => TOPPINGS_DATA.find((t) => t.id === tid)?.shortLabel[lang] || tid)
                    .join(' & ')}`
                : ''}
              {selectedSauce ? ` · ${selectedSauce.label[lang]}` : ''}
            </span>
            <a
              href={BODA_LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('get_directions', { source: 'creation_ticket' })}
              className="font-body text-body-sm text-on-turquoise-soft underline"
            >
              {copy.ticketReady}
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 pt-1 lg:pt-2">
        <button
          type="button"
          onClick={() => {
            const next = !ticketShown;
            setTicketShown(next);
            track('creation_order_click', { source, shown: next });
          }}
          className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-navy text-cream border-2 border-navy px-5 py-3 font-body text-label-lg hover:bg-turquoise hover:text-on-turquoise transition-colors cursor-pointer"
        >
          <span>{copy.orderBtn}</span>
          <Store className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            reset();
            track('creation_reset', { source });
          }}
          aria-label={copy.resetLabel}
          className="min-h-[48px] rounded-full bg-light-surface-container-low border-2 border-navy px-4 py-3 font-body text-label-md text-navy hover:bg-pink-soft transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">{copy.resetLabel}</span>
            <span className="lg:hidden">{copy.resetShort}</span>
          </span>
        </button>
      </div>
    </>
  );
}
