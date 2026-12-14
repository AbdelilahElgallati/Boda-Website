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
import type { CreationApi } from './useCreation';
import { cn } from '@/lib/utils';

type BuilderVariant = 'home' | 'studio';

interface CreationStepsProps {
  variant: BuilderVariant;
  creation: CreationApi;
}

const TOPPING_BG: Record<ToppingCategory, string> = {
  Fruit: 'bg-mango-soft text-on-mango-soft',
  Crispy: 'bg-turquoise-soft text-on-turquoise-soft',
  Sweet: 'bg-pink-soft text-on-pink-soft',
  Salty: 'bg-lavender-soft text-on-lavender-soft',
};

const STEP_CIRCLE_CLASSES = [
  'bg-turquoise text-on-turquoise',
  'bg-lavender text-on-lavender',
  'bg-pink text-on-pink',
] as const;

function StepShell({
  variant,
  index,
  title,
  accent,
  children,
}: {
  variant: BuilderVariant;
  index: number;
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  const studio = variant === 'studio';
  const Heading = studio ? 'h2' : 'h3';

  return (
    <section
      className={cn(
        'rounded-lg bg-cream border-2 border-navy p-gutter-xl flex flex-col',
        studio ? 'gap-5' : 'gap-4'
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'inline-flex items-center justify-center rounded-full border-2 border-navy font-headline',
              studio ? 'w-10 h-10 text-headline-sm' : 'w-9 h-9 text-body-md font-bold',
              STEP_CIRCLE_CLASSES[index]
            )}
          >
            {index + 1}
          </span>
          <Heading
            className={cn(
              'font-headline text-navy',
              studio ? 'text-headline-lg' : 'text-headline-md'
            )}
          >
            {title}
          </Heading>
        </div>
        <span
          dir="rtl"
          className={cn(
            'font-arabic text-navy',
            studio ? 'text-arabic-display' : 'text-arabic-accent'
          )}
        >
          {accent}
        </span>
      </div>
      {children}
    </section>
  );
}

/** Desktop 3-step selector: base, toppings, sauce. Shared by both builder variants. */
export function CreationSteps({ variant, creation }: CreationStepsProps) {
  const { lang } = useLanguage();
  const copy = BUILDER_COPY[lang];
  const studio = variant === 'studio';
  const [categoryFilter, setCategoryFilter] = useState<'all' | ToppingCategory>('all');

  const { state, setBase, toggleTopping, setSauce } = creation;

  const filteredToppings =
    categoryFilter === 'all'
      ? TOPPINGS_DATA
      : TOPPINGS_DATA.filter((t) => t.category === categoryFilter);

  const gridGap = studio ? 'gap-4' : 'gap-3';
  const optionPadding = studio ? 'p-5' : 'p-4';

  const titles = studio
    ? [copy.step1TitleStudio, copy.step2TitleStudio, copy.step3TitleStudio]
    : [copy.step1TitleHome, copy.step2TitleHome, copy.step3TitleHome];
  const accents = [copy.step1Accent, copy.step2Accent, copy.step3Accent];

  return (
    <div className={cn('flex flex-col', studio ? 'gap-gutter-xl' : 'gap-gutter-lg')}>
      {/* STEP 1: base */}
      <StepShell variant={variant} index={0} title={titles[0]} accent={accents[0]}>
        <div className={cn('grid grid-cols-3', gridGap)}>
          {SOFT_SERVE_BASES.map((b) => {
            const active = state.base === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setBase(b.id)}
                className={cn(
                  `rounded-md border-2 border-navy ${optionPadding} text-left transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer`,
                  active
                    ? 'bg-turquoise text-on-turquoise sticker-shadow'
                    : 'bg-light-surface-container-low text-navy'
                )}
              >
                <span className="block font-headline text-headline-sm">{b.label[lang]}</span>
                <span className="block font-body text-body-sm mt-1">{b.sub[lang]}</span>
              </button>
            );
          })}
        </div>
      </StepShell>

      {/* STEP 2: toppings */}
      <StepShell variant={variant} index={1} title={titles[1]} accent={accents[1]}>
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filtrer les toppings par catégorie"
        >
          {(['all', 'Fruit', 'Crispy', 'Sweet', 'Salty'] as const).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  'rounded-full border-2 border-navy px-4 py-1.5 font-body text-label-md transition-colors cursor-pointer',
                  active ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-turquoise-soft'
                )}
              >
                {cat === 'all' ? copy.allFilter : cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3">
          {filteredToppings.map((t) => {
            const active = state.toppings.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => toggleTopping(t.id)}
                className={cn(
                  'rounded-full border-2 border-navy px-4 py-2.5 font-body text-label-md transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer',
                  TOPPING_BG[t.category],
                  active && 'ring-2 ring-navy sticker-shadow -translate-y-0.5'
                )}
              >
                <span className="inline-flex items-center gap-2">
                  {t.label[lang]}
                  {!studio && (
                    <Badge color="cream" border="navyThin" className="px-2 py-0.5 lg:border">
                      {t.category}
                    </Badge>
                  )}
                  {studio && <span aria-hidden="true">· {t.category}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </StepShell>

      {/* STEP 3: sauce */}
      <StepShell variant={variant} index={2} title={titles[2]} accent={accents[2]}>
        <div className={cn('grid grid-cols-2', gridGap)}>
          {SAUCES_DATA.map((s) => {
            const active = state.sauce === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSauce(s.id)}
                className={cn(
                  `rounded-md border-2 border-navy ${optionPadding} text-left transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer`,
                  active
                    ? 'bg-pink text-on-pink sticker-shadow'
                    : 'bg-light-surface-container-low text-navy'
                )}
              >
                <span className="block font-headline text-headline-sm">{s.label[lang]}</span>
                <span className="block font-body text-body-sm mt-1">{s.sub[lang]}</span>
              </button>
            );
          })}
        </div>
      </StepShell>
    </div>
  );
}
