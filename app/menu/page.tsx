'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  BODA_IMAGES,
  BUBBLE_TEAS,
  SAUCES_DATA,
  SOFT_SERVE_BASES,
  TOPPING_FAMILIES,
} from '@/lib/boda-data';
import { MENU_COPY, type MenuCategoryId } from '@/lib/copy';
import { useLanguage } from '@/components/LanguageProvider';
import { BodaImage } from '@/components/BodaImage';
import { Badge, BadgeColor } from '@/components/Badge';
import { SectionHeader } from '@/components/SectionHeader';
import { PageHero } from '@/components/PageHero';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const FAMILY_BADGE_COLORS: Record<string, BadgeColor> = {
  Fruit: 'mango',
  Crispy: 'turquoise',
  Sweet: 'pink',
  Salty: 'lavender',
};

export default function MenuPage() {
  const { lang } = useLanguage();
  const copy = MENU_COPY[lang];
  const [activeCat, setActiveCat] = useState<MenuCategoryId>('soft-serve');

  return (
    <main id="contenu">
      {/* EDITORIAL MENU HERO */}
      <PageHero
        sectionClassName="pt-6 pb-6 lg:pt-gutter-2xl lg:pb-gutter-xl border-b-2 border-navy"
        badge={copy.badge}
        badgeColor="mango"
        accent={copy.heroAccent}
        title={copy.title}
        contentClassName="col-span-12 lg:col-span-8 flex flex-col gap-3 lg:gap-4"
        mediaClassName="col-span-12 lg:col-span-4 flex flex-col gap-4 lg:pb-2"
        media={
          <>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
              {copy.subtitle}
            </p>
            <Link
              href="/ta-creation"
              onClick={() => track('cta_create', { source: 'menu_hero' })}
              className="hidden lg:inline-flex items-center justify-center gap-2 self-start rounded-full bg-turquoise text-on-turquoise border-2 border-navy px-6 py-3 sticker-shadow font-body text-label-lg hover:-translate-y-0.5 transition-transform"
            >
              <span>{copy.ctaCreate}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </>
        }
        below={
          <nav
            aria-label="Catégories du menu"
            className="mt-5 lg:mt-gutter-xl flex items-center gap-2 lg:gap-3 overflow-x-auto pb-2"
          >
            {copy.nav.map((item) => {
              const isActive = activeCat === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveCat(item.id)}
                  className={cn(
                    'shrink-0 min-h-[44px] lg:min-h-0 inline-flex items-center gap-2 rounded-full border-2 border-navy px-4 lg:px-5 py-2 lg:py-2.5 font-body text-label-sm lg:text-label-md transition-colors',
                    isActive ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-turquoise-soft'
                  )}
                >
                  <span className="lg:hidden">{item.mobile}</span>
                  <span className="hidden lg:inline">{item.desktop}</span>
                </a>
              );
            })}
          </nav>
        }
      />

      {/* 01. GLACES SOFT SERVE */}
      <section id="soft-serve" className="py-8 lg:py-section bg-turquoise-soft border-b-2 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin grid grid-cols-12 gap-5 lg:gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-4 lg:gap-gutter-lg">
            <SectionHeader
              badge={copy.s1Badge}
              badgeColor="turquoise"
              accent={copy.s1Accent}
              title={copy.s1Title}
              subtitle={copy.s1Sub}
              subtitleClassName="hidden lg:block text-body-lg text-on-turquoise-soft max-w-lg"
              className="gap-4 lg:gap-gutter-lg"
            />

            {/* Mobile photo placement */}
            <div className="lg:hidden">
              <BodaImage
                src={BODA_IMAGES.menuSoftServeDuo}
                alt="Glaces soft serve BODA"
                className="w-full h-64 object-cover rounded-lg border-2 border-navy sticker-shadow"
              />
            </div>

            {/* Editorial List */}
            <div className="divide-y-2 divide-navy border-y-2 border-navy">
              {SOFT_SERVE_BASES.map((base, idx) => (
                <div
                  key={base.id}
                  className="py-3.5 lg:py-5 flex items-center lg:items-baseline justify-between gap-3 lg:gap-4"
                >
                  <div>
                    <h3 className="font-headline text-headline-sm lg:text-headline-md text-navy">
                      {base.label[lang]}
                    </h3>
                    <p className="font-body text-body-sm lg:text-body-md text-on-turquoise-soft mt-0.5 lg:mt-1">
                      {base.description[lang]}
                    </p>
                  </div>
                  <Badge
                    color={idx === 2 ? 'mango' : 'cream'}
                    border="navyThin"
                    size="sm"
                    className="shrink-0"
                  >
                    {base.tag[lang]}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block col-span-6 relative">
            <BodaImage
              src={BODA_IMAGES.menuSoftServeDuo}
              alt="Deux pots de glace soft serve BODA Fleur de lait et Chocolat"
              className="w-full h-[500px] object-cover rounded-lg border-2 border-navy sticker-shadow-lg"
            />
            <div className="absolute -bottom-5 -left-5">
              <Badge color="mango" className="px-6 py-3 text-label-lg" shadow>
                {copy.s1Formula}
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* 02. TOPPINGS */}
      <section id="toppings" className="py-8 lg:py-section bg-light-surface border-b-2 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-5 lg:gap-gutter-xl">
          <div className="grid grid-cols-12 gap-4 lg:gap-gutter-lg items-end">
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-3">
              <SectionHeader
                badge={copy.s2Badge}
                badgeColor="lavender"
                accent={copy.s2Accent}
                title={copy.s2Title}
                className="gap-3"
              />
            </div>
            <div className="col-span-12 lg:col-span-5">
              <BodaImage
                src={BODA_IMAGES.menuToppingsBar}
                alt="Bar à toppings BODA : fruits frais, perles croustillantes, biscuits et noix"
                className="w-full h-44 object-cover rounded-lg lg:rounded-md border-2 border-navy lg:sticker-shadow"
              />
            </div>
          </div>

          {/* Mobile 2x2 Topping Families */}
          <div className="grid grid-cols-2 gap-3 lg:hidden">
            {TOPPING_FAMILIES.map((fam) => (
              <div key={fam.key} className={cn('rounded-md border-2 border-navy p-4', fam.mobileBgClass)}>
                <span className="font-headline text-body-lg font-bold text-navy">
                  {fam.mobileTitle[lang]}
                </span>
                <p className={cn('font-body text-body-sm mt-1', fam.subTextClass)}>
                  {fam.mobileSummary[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop 4 Editorial Columns */}
          <div className="hidden lg:grid grid-cols-4 border-2 border-navy rounded-lg overflow-hidden bg-cream">
            {TOPPING_FAMILIES.map((fam, idx) => (
              <div
                key={fam.key}
                className={cn(
                  'p-6 flex flex-col gap-4 border-navy',
                  idx < 3 && 'border-r-2',
                  fam.bgClass
                )}
              >
                <Badge color={FAMILY_BADGE_COLORS[fam.key] ?? 'turquoise'} size="sm" className="self-start">
                  {fam.badge}
                </Badge>
                <h3 className="font-headline text-headline-md text-navy">{fam.title[lang]}</h3>
                <ul className="flex flex-col gap-2.5 font-body text-body-md text-navy">
                  {fam.items[lang].map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. SAUCES */}
      <section id="sauces" className="py-8 lg:py-section bg-pink-soft border-b-2 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin grid grid-cols-12 gap-5 lg:gap-gutter-xl items-center">
          <div className="hidden lg:block col-span-5">
            <BodaImage
              src={BODA_IMAGES.creationPistacheCup}
              alt="Nappage pistache crispy et caramel beurre salé sur glace BODA"
              className="w-full h-[420px] object-cover rounded-lg border-2 border-navy sticker-shadow-lg"
            />
          </div>

          <div className="col-span-12 lg:col-span-7 flex flex-col gap-4 lg:gap-gutter-lg">
            <SectionHeader
              badge={copy.s3Badge}
              badgeColor="pink"
              accent={copy.s3Accent}
              title={copy.s3Title}
              className="gap-4 lg:gap-gutter-lg"
            />

            <div className="lg:hidden">
              <BodaImage
                src={BODA_IMAGES.creationPistacheCup}
                alt="Sauces BODA"
                className="w-full h-56 object-cover rounded-lg border-2 border-navy sticker-shadow"
              />
            </div>

            {/* Mobile divide list */}
            <div className="divide-y-2 divide-navy border-y-2 border-navy lg:hidden">
              {SAUCES_DATA.map((sauce) => (
                <div key={sauce.id} className="py-3">
                  <span className="font-headline text-headline-sm text-navy">
                    {sauce.label[lang]}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/ta-creation"
              onClick={() => track('cta_create', { source: 'menu_sauces_mobile' })}
              className="lg:hidden w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-navy text-cream border-2 border-navy px-6 py-3 sticker-shadow font-body text-label-lg"
            >
              <span>{copy.ctaCreate}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            {/* Desktop 2x2 grid */}
            <div className="hidden lg:grid grid-cols-2 gap-gutter-md">
              {SAUCES_DATA.map((sauce) => (
                <div key={sauce.id} className="border-t-2 border-navy pt-4">
                  <h3 className="font-headline text-headline-sm text-navy">{sauce.label[lang]}</h3>
                  <p className="font-body text-body-md text-on-pink-soft mt-1">
                    {sauce.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04. BUBBLE TEA */}
      <section id="bubble-tea" className="py-10 lg:py-section bg-navy text-cream">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-5 lg:gap-gutter-2xl">
          <div className="flex flex-wrap items-end justify-between gap-4 lg:gap-gutter-lg">
            <div className="flex flex-col gap-3 w-full lg:w-auto">
              <SectionHeader
                tone="dark"
                badge={copy.s4Badge}
                badgeColor="turquoise"
                accent={copy.s4Accent}
                title={copy.s4Title}
                className="gap-3"
              />
            </div>
            <p className="hidden lg:block font-body text-body-lg text-turquoise-soft max-w-md">
              {copy.s4Sub}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-gutter-lg">
            {BUBBLE_TEAS.map((tea) => (
              <article key={tea.id} className="flex flex-col gap-2 lg:gap-3">
                <BodaImage
                  src={tea.image}
                  alt={tea.name[lang]}
                  className={cn(
                    'w-full h-52 lg:h-80 object-cover border-2',
                    tea.roundedClass,
                    tea.borderColor
                  )}
                />
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-headline text-body-md lg:text-headline-sm font-bold text-cream">
                    {tea.name[lang]}
                  </h3>
                  <span
                    dir="rtl"
                    className={cn('hidden lg:inline font-arabic text-body-md', tea.stickerTextColor)}
                  >
                    {tea.sticker}
                  </span>
                </div>
                <p className="hidden lg:block font-body text-body-sm text-cream/80">
                  {tea.shortDesc[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
