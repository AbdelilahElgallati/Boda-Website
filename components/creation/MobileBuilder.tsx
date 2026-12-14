'use client';

import React, { useState } from 'react';
import {
  SAUCES_DATA,
  SOFT_SERVE_BASES,
  TOPPINGS_DATA,
  type ToppingCategory,
} from '@/lib/boda-data';
import { BUILDER_COPY } from '@/lib/copy';
import { useLanguage } from '../LanguageProvider';
import { Badge } from '../Badge';
import { CreationTicket } from './CreationTicket';
import type { CreationApi } from './useCreation';
import { cn } from '@/lib/utils';

const TOPPING_BG: Record<ToppingCategory, string> = {
  Fruit: 'bg-mango-soft text-on-mango-soft',
  Crispy: 'bg-turquoise-soft text-on-turquoise-soft',
  Sweet: 'bg-pink-soft text-on-pink-soft',
  Salty: 'bg-lavender-soft text-on-lavender-soft',
};

interface MobileBuilderProps {
  variant: 'home' | 'studio';
  creation: CreationApi;
}

function MobileStepHeading({ title, accent }: { title: string; accent?: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="font-headline text-headline-sm text-navy">{title}</h2>
      {accent && (
        <span dir="rtl" className="font-arabic text-arabic-accent text-navy">
          {accent}
        </span>
      )}
    </div>
  );
}

/** Mobile builder UI: focused step tabs (studio) or compact card (home). */
export function MobileBuilder({ variant, creation }: MobileBuilderProps) {
  const { lang } = useLanguage();
  const copy = BUILDER_COPY[lang];
  const [mobileStep, setMobileStep] = useState<1 | 2 | 3>(1);
  const { state, selectedBase, setBase, toggleTopping, setSauce } = creation;

  if (variant === 'home') {
    return (
      <div className="lg:hidden rounded-lg bg-cream border-2 border-navy p-4 flex flex-col gap-4 sticker-shadow">
        <div className="flex items-center justify-between border-b-2 border-navy pb-3">
          <span className="font-headline text-headline-sm text-navy">{copy.glaceLabel}</span>
          <Badge color="turquoise" border="navyThin" size="sm" className="text-label-md px-3 lg:border">
            {selectedBase.label[lang]}
          </Badge>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {SOFT_SERVE_BASES.map((b) => {
            const active = state.base === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setBase(b.id)}
                className={cn(
                  'min-h-[44px] rounded-md border-2 border-navy px-2 py-2 font-body text-label-sm cursor-pointer transition-colors',
                  active ? 'bg-turquoise text-on-turquoise' : 'bg-light-surface-container-low text-navy'
                )}
              >
                {b.label[lang]}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-b-2 border-navy pb-2 pt-2">
          <span className="font-headline text-headline-sm text-navy">{copy.toppingsLabel}</span>
          <span className="font-body text-label-sm text-navy tabular-nums">
            {state.toppings.length} / 2
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {TOPPINGS_DATA.filter((t, i) => i % 2 === 0 || t.category === 'Salty')
            .slice(0, 4)
            .map((t) => {
              const active = state.toppings.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleTopping(t.id)}
                  className={cn(
                    'min-h-[44px] rounded-full border-2 border-navy px-3.5 py-2 font-body text-label-sm cursor-pointer',
                    TOPPING_BG[t.category],
                    active && 'ring-2 ring-navy sticker-shadow'
                  )}
                >
                  {t.shortLabel[lang]} · {t.category}
                </button>
              );
            })}
        </div>

        <div className="flex items-center justify-between border-b-2 border-navy pb-2 pt-2">
          <span className="font-headline text-headline-sm text-navy">{copy.sauceLabel}</span>
          <span className="font-body text-label-sm text-navy">
            {creation.selectedSauce ? creation.selectedSauce.label[lang] : copy.toChoose}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {SAUCES_DATA.slice(0, 2).map((s) => {
            const active = state.sauce === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSauce(s.id)}
                className={cn(
                  'min-h-[44px] rounded-md border-2 border-navy px-3 py-2 font-body text-label-sm cursor-pointer transition-colors',
                  active ? 'bg-pink text-on-pink' : 'bg-light-surface-container-low text-navy'
                )}
              >
                {s.label[lang]}
              </button>
            );
          })}
        </div>

        <CreationTicket creation={creation} source="home-mobile" />
      </div>
    );
  }

  return (
    <>
      {/* Mobile Step Tabs */}
      <div className="grid grid-cols-3 gap-2 lg:hidden" role="group" aria-label="Étapes de création">
        {([1, 2, 3] as const).map((step) => {
          const active = mobileStep === step;
          const label =
            step === 1 ? copy.mobileTab1 : step === 2 ? copy.mobileTab2 : copy.mobileTab3;
          return (
            <button
              key={step}
              type="button"
              aria-pressed={active}
              onClick={() => setMobileStep(step)}
              className={cn(
                'min-h-[44px] rounded-full border-2 border-navy font-body text-label-sm cursor-pointer transition-colors',
                active ? 'bg-navy text-cream' : 'bg-cream text-navy'
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Mobile Step Panels */}
      <div className="rounded-lg bg-cream border-2 border-navy p-4 sticker-shadow lg:hidden">
        {mobileStep === 1 && (
          <div className="flex flex-col gap-3">
            <MobileStepHeading title={copy.mobileChooseBase} accent="بوظة" />
            {SOFT_SERVE_BASES.map((b) => {
              const active = state.base === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBase(b.id)}
                  className={cn(
                    'min-h-[48px] w-full rounded-md border-2 border-navy px-4 py-3 text-left font-headline text-body-lg font-bold cursor-pointer transition-colors',
                    active
                      ? 'bg-turquoise text-on-turquoise sticker-shadow'
                      : 'bg-light-surface-container-low text-navy'
                  )}
                >
                  {b.label[lang]}
                </button>
              );
            })}
          </div>
        )}

        {mobileStep === 2 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-navy">
                {copy.step2TitleHome}
              </h2>
              <span className="font-body text-label-sm text-navy tabular-nums">
                {state.toppings.length} / 2
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TOPPINGS_DATA.map((t) => {
                const active = state.toppings.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTopping(t.id)}
                    className={cn(
                      'min-h-[44px] rounded-full border-2 border-navy px-4 py-2 font-body text-label-sm cursor-pointer transition-transform',
                      TOPPING_BG[t.category],
                      active && 'ring-2 ring-navy sticker-shadow -translate-y-0.5'
                    )}
                  >
                    {t.shortLabel[lang]} · {t.category}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {mobileStep === 3 && (
          <div className="flex flex-col gap-3">
            <MobileStepHeading title={copy.step3TitleHome} accent="صلصة" />
            {SAUCES_DATA.map((s) => {
              const active = state.sauce === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSauce(s.id)}
                  className={cn(
                    'min-h-[48px] w-full rounded-md border-2 border-navy px-4 py-3 text-left font-headline text-body-lg font-bold cursor-pointer transition-colors',
                    active
                      ? 'bg-pink text-on-pink sticker-shadow'
                      : 'bg-light-surface-container-low text-navy'
                  )}
                >
                  {s.label[lang]}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
