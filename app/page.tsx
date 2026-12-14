'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, AtSign, Camera, MapPin, Navigation } from 'lucide-react';
import { BODA_IMAGES, BODA_LOCATION, BUBBLE_TEAS } from '@/lib/boda-data';
import { HOME_COPY } from '@/lib/copy';
import { useLanguage } from '@/components/LanguageProvider';
import { BodaImage } from '@/components/BodaImage';
import { BodaCreationBuilder } from '@/components/BodaCreationBuilder';
import { EssaouiraMap } from '@/components/EssaouiraMap';
import { Badge, BadgeColor } from '@/components/Badge';
import { SectionHeader } from '@/components/SectionHeader';
import { PageHero } from '@/components/PageHero';
import { SocialProof } from '@/components/SocialProof';
import { track } from '@/lib/analytics';

const TEA_BADGE_COLORS: Record<string, BadgeColor> = {
  'brown-sugar': 'turquoise',
  'hibiscus-baies': 'pink',
  'agrumes-the-vert': 'mango',
  'caramel-latte': 'lavender',
};

export default function HomePage() {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];

  return (
    <main id="contenu">
      {/* 2. HERO SECTION */}
      <PageHero
        sectionClassName="pt-6 pb-10 lg:pt-gutter-xl lg:pb-section overflow-hidden border-b-0"
        gridClassName="grid grid-cols-12 gap-5 lg:gap-gutter-xl items-start relative"
        above={
          <>
            {/* Desktop Top Meta Strip */}
            <div className="hidden lg:flex flex-wrap items-center justify-between gap-4 pb-gutter-lg border-b-2 border-navy/15 mb-gutter-xl">
              <div className="flex items-center gap-3">
                <Badge color="mango" className="px-4 py-1" shadow>
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.locationTag}
                </Badge>
                <span className="font-body text-label-md text-light-on-surface-variant uppercase tracking-wider">
                  {copy.tagline}
                </span>
              </div>
              <span dir="rtl" className="font-arabic text-arabic-display text-navy leading-none">
                BODA و صافي
              </span>
            </div>

            {/* Mobile Top Meta Row */}
            <div className="flex lg:hidden items-center justify-between gap-2 mb-5">
              <Badge color="mango" size="sm" className="px-3.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.locationMobile}
              </Badge>
              <Badge color="turquoiseSoft" className="font-arabic text-label-md">
                BODA و صافي
              </Badge>
            </div>
          </>
        }
        titleClassName="lg:hero-poster-type"
        title={
          <>
            {copy.heroTitleLine1}
            <br />
            {copy.heroTitleLine2}
          </>
        }
        subtitle={copy.heroSub}
        contentClassName="col-span-12 lg:col-span-7 flex flex-col items-start gap-4 lg:gap-gutter-xl relative z-20 lg:pt-4"
        actions={
          <div className="hidden lg:flex flex-wrap items-center gap-gutter-md">
            <Link
              href="/menu"
              onClick={() => track('cta_menu', { source: 'home_hero' })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary border-2 border-navy px-8 py-4 sticker-shadow transition-transform duration-150 hover:-translate-y-0.5"
            >
              <span className="font-body text-label-lg">{copy.ctaMenu}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href="#visite"
              onClick={() => track('cta_visit', { source: 'home_hero' })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-turquoise text-on-turquoise border-2 border-navy px-8 py-4 sticker-shadow transition-transform duration-150 hover:-translate-y-0.5"
            >
              <span className="font-body text-label-lg">{copy.ctaVisit}</span>
            </a>
          </div>
        }
        mediaClassName="col-span-12 lg:col-span-5 relative flex justify-end mt-1 lg:mt-0"
        media={
          <div className="relative w-full lg:max-w-[500px]">
            <BodaImage
              src={BODA_IMAGES.heroSoftServe}
              alt="Glace soft-serve BODA 50/50 fleur de lait et chocolat avec toppings croustillants"
              className="w-full h-[360px] lg:h-[610px] object-cover rounded-t-full rounded-b-lg lg:rounded-b-none border-2 border-navy sticker-shadow lg:sticker-shadow-lg"
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
            />

            {/* Playful Scalloped Turquoise Seal Sticker (Desktop) */}
            <div className="hidden lg:flex absolute -left-12 top-10 -rotate-12 w-32 h-32 items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm" aria-hidden="true">
                <path
                  d="M60 4 L70 15 L85 9 L89 24 L105 24 L102 39 L116 46 L108 59 L116 72 L102 79 L105 94 L89 94 L85 109 L70 103 L60 114 L50 103 L35 109 L31 94 L15 94 L18 79 L4 72 L12 59 L4 46 L18 39 L15 24 L31 24 L35 9 L50 15 Z"
                  fill="#43C6DB"
                  stroke="#162B44"
                  strokeWidth="2.5"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span dir="rtl" className="font-arabic text-arabic-accent text-on-turquoise leading-none">
                  بصحتك!
                </span>
                <span className="font-body text-label-sm text-on-turquoise mt-0.5">ESSAOUIRA</span>
              </div>
            </div>

            {/* Mobile Turquoise Pill Sticker */}
            <div className="lg:hidden absolute top-6 left-2 -rotate-12">
              <Badge color="turquoise" arabic className="px-4 py-2 sticker-tilt" shadow>
                بصحتك!
              </Badge>
            </div>

            {/* Playful Pink Sticker */}
            <div className="absolute bottom-5 right-2 lg:bottom-auto lg:-right-5 lg:top-1/2 rotate-6">
              <Badge color="pink" arabic className="px-4 py-2 lg:px-5 lg:py-3 sticker-tilt" shadow>
                هادشي بنين
              </Badge>
            </div>

            {/* Playful Mango Formula Pill (Desktop) */}
            <Link
              href="/ta-creation"
              className="hidden lg:flex absolute -left-10 bottom-8 -rotate-2 items-center transition-transform duration-150 hover:-translate-y-1"
            >
              <Badge color="mango" shadow className="px-6 py-3 gap-3 sticker-tilt">
                <span className="font-headline text-headline-sm text-on-mango">1 + 2 + 1</span>
                <span className="font-body text-label-md text-on-mango">Ta Création BODA</span>
              </Badge>
            </Link>
          </div>
        }
      >
        {/* Mobile Full-Width CTAs */}
        <div className="flex lg:hidden flex-col gap-3 pt-2">
          <a
            href="#decouverte"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-navy text-cream border-2 border-navy px-6 py-3.5 sticker-shadow font-body text-label-lg"
          >
            <span>{copy.ctaMenu}</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="#visite"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-turquoise text-on-turquoise border-2 border-navy px-6 py-3.5 font-body text-label-lg"
          >
            <span>{copy.ctaVisit}</span>
          </a>
        </div>
      </PageHero>

      {/* 3. ANIMATED BRAND STRIP */}
      <div
        aria-label="Bandeau BODA"
        className="relative z-20 w-full bg-navy text-cream border-y-2 border-navy py-3 lg:py-4 overflow-hidden"
      >
        <div className="marquee-track items-center gap-6 lg:gap-10">
          {[0, 1].map((loop) => (
            <div
              key={loop}
              aria-hidden={loop === 1 ? 'true' : undefined}
              className="flex items-center gap-6 lg:gap-10 pr-6 lg:pr-10"
            >
              <span className="font-headline text-body-lg lg:text-headline-sm font-bold tracking-wide text-cream">
                SOFT SERVE
              </span>
              <span className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-turquoise" />
              <span className="font-headline text-body-lg lg:text-headline-sm font-bold tracking-wide text-mango">
                BUBBLE TEA
              </span>
              <span className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-pink" />
              <span className="font-headline text-body-lg lg:text-headline-sm font-bold tracking-wide text-cream">
                ESSAOUIRA
              </span>
              <span className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-lavender" />
              <span dir="rtl" className="font-arabic text-body-lg lg:text-headline-sm font-bold text-turquoise">
                بوظة
              </span>
              <span className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-mango" />
              <span dir="rtl" className="font-arabic text-body-lg lg:text-headline-sm font-bold text-pink">
                بصحتك!
              </span>
              <span className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-turquoise" />
            </div>
          ))}
        </div>
      </div>

      {/* 4. PRODUCT DISCOVERY */}
      <section id="decouverte" className="bg-light-surface lg:border-t-2 lg:border-navy">
        {/* Section Intro */}
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin pt-10 pb-6 lg:py-gutter-2xl grid grid-cols-12 gap-4 lg:gap-gutter-lg items-end">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-2 lg:gap-3">
            <span className="font-body text-label-sm lg:text-label-md uppercase text-light-on-surface-variant tracking-wider">
              {copy.discoveryKicker}
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-navy text-balance">
              {copy.discoveryTitle}
            </h2>
          </div>
          <div className="hidden lg:block col-span-5 pb-2">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {copy.discoverySub}
            </p>
          </div>
        </div>

        {/* Band 1: Glaces Soft Serve */}
        <article className="bg-turquoise-soft border-t-2 border-navy">
          <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin py-8 lg:py-gutter-2xl grid grid-cols-12 gap-4 lg:gap-gutter-xl items-center">
            <div className="col-span-12 lg:col-span-6 flex flex-col items-start gap-4">
              <div className="flex items-center justify-between lg:justify-start w-full lg:w-auto gap-3">
                <Badge color="turquoise" size="sm" className="lg:hidden px-3">
                  {copy.band1Badge}
                </Badge>
                <span className="hidden lg:inline font-headline text-headline-lg text-navy">01</span>
                <span className="hidden lg:inline h-0.5 w-10 bg-navy" />
                <span dir="rtl" className="font-arabic text-arabic-accent lg:text-arabic-display text-navy">
                  بوظة
                </span>
              </div>
              <h3 className="font-headline text-headline-lg-mobile lg:text-display-lg text-navy">
                {copy.band1Title}
              </h3>
              <div className="lg:hidden w-full">
                <BodaImage
                  src={BODA_IMAGES.creationPistacheCup}
                  alt="Glaces Soft Serve BODA"
                  className="w-full h-64 object-cover rounded-md border-2 border-navy"
                />
              </div>
              <p className="font-body text-body-md lg:text-body-lg text-on-turquoise-soft max-w-md text-pretty">
                {copy.band1Body}
              </p>
              <Link
                href="/menu#soft-serve"
                className="mt-1 lg:mt-2 inline-flex items-center gap-2 rounded-full bg-navy text-cream border-2 border-navy px-6 py-3 font-body text-label-lg hover:bg-turquoise hover:text-on-turquoise transition-colors"
              >
                <span>{copy.band1Cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="hidden lg:block col-span-6">
              <BodaImage
                src={BODA_IMAGES.menuSoftServeDuo}
                alt="Glaces soft serve BODA Fleur de lait et Chocolat"
                className="w-full h-[380px] object-cover rounded-lg border-2 border-navy sticker-shadow-lg"
              />
            </div>
          </div>
        </article>

        {/* Band 2: Bubble Tea */}
        <article className="bg-pink-soft border-t-2 border-navy">
          <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin py-8 lg:py-gutter-2xl grid grid-cols-12 gap-4 lg:gap-gutter-xl items-center">
            <div className="hidden lg:block col-span-6 order-1">
              <BodaImage
                src={BODA_IMAGES.caramelLatteBoba}
                alt="Bubble tea BODA و صافي au sucre brun"
                className="w-full h-[380px] object-cover rounded-lg border-2 border-navy sticker-shadow-lg"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 lg:order-2 flex flex-col items-start gap-4">
              <div className="flex items-center justify-between lg:justify-start w-full lg:w-auto gap-3">
                <Badge color="pink" size="sm" className="lg:hidden px-3">
                  {copy.band2Badge}
                </Badge>
                <span className="hidden lg:inline font-headline text-headline-lg text-navy">02</span>
                <span className="hidden lg:inline h-0.5 w-10 bg-navy" />
                <span dir="rtl" className="font-arabic text-arabic-accent lg:text-arabic-display text-navy">
                  و صافي
                </span>
              </div>
              <h3 className="font-headline text-headline-lg-mobile lg:text-display-lg text-navy">
                {copy.band2Title}
              </h3>
              <div className="lg:hidden w-full">
                <BodaImage
                  src={BODA_IMAGES.caramelLatteBoba}
                  alt="Bubble Tea BODA"
                  className="w-full h-64 object-cover rounded-md border-2 border-navy"
                />
              </div>
              <p className="font-body text-body-md lg:text-body-lg text-on-pink-soft max-w-md text-pretty">
                {copy.band2Body}
              </p>
              <Link
                href="/menu#bubble-tea"
                className="mt-1 lg:mt-2 inline-flex items-center gap-2 rounded-full bg-pink text-on-pink border-2 border-navy px-6 py-3 font-body text-label-lg hover:bg-navy hover:text-cream transition-colors"
              >
                <span>{copy.band2Cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        {/* Band 3: Ta Création BODA */}
        <article className="bg-mango-soft border-t-2 border-b-2 lg:border-b-0 border-navy">
          <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin py-8 lg:py-gutter-2xl grid grid-cols-12 gap-4 lg:gap-gutter-xl items-center">
            <div className="col-span-12 lg:col-span-6 flex flex-col items-start gap-4">
              <div className="flex items-center justify-between lg:justify-start w-full lg:w-auto gap-3">
                <Badge color="mango" size="sm" className="lg:hidden px-3">
                  {copy.band3Badge}
                </Badge>
                <span className="hidden lg:inline font-headline text-headline-lg text-navy">03</span>
                <span className="hidden lg:inline h-0.5 w-10 bg-navy" />
                <span dir="rtl" className="font-arabic text-arabic-accent lg:text-arabic-display text-navy">
                  اختار(ي)
                </span>
              </div>
              <h3 className="font-headline text-headline-lg-mobile lg:text-display-lg text-navy">
                {copy.band3Title}
              </h3>
              <div className="lg:hidden w-full">
                <BodaImage
                  src={BODA_IMAGES.taCreationMenu}
                  alt="Ta Création BODA"
                  className="w-full h-64 object-cover rounded-md border-2 border-navy"
                />
              </div>
              <p className="font-body text-body-md lg:text-body-lg text-on-mango-soft max-w-md text-pretty">
                {copy.band3Body}
              </p>
              <Link
                href="/ta-creation"
                className="mt-1 lg:mt-2 inline-flex items-center gap-2 rounded-full bg-mango text-on-mango border-2 border-navy px-6 py-3 font-body text-label-lg hover:bg-navy hover:text-cream transition-colors"
              >
                <span>{copy.band3Cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="hidden lg:block col-span-6">
              <BodaImage
                src={BODA_IMAGES.taCreationMenu}
                alt="Menu Ta Création BODA : 1 glace, 2 toppings, 1 sauce"
                className="w-full h-[380px] object-cover rounded-lg border-2 border-navy sticker-shadow-lg"
              />
            </div>
          </div>
        </article>
      </section>

      {/* WAVY ORGANIC DIVIDER (Desktop) */}
      <div className="hidden lg:block w-full overflow-hidden leading-none bg-light-surface">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-14 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 36C180 72 360 0 540 36C720 72 900 0 1080 36C1260 72 1350 18 1440 36V72H0V36Z"
            fill="#F4EEFF"
          />
          <path
            d="M0 36C180 72 360 0 540 36C720 72 900 0 1080 36C1260 72 1350 18 1440 36"
            stroke="#162B44"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* 5. CREATE YOUR BODA (Interactive 3-Step Builder) */}
      <BodaCreationBuilder variant="home" />

      {/* 6. BUBBLE TEA SHOWCASE */}
      <section id="bubble-tea" className="relative py-10 lg:py-section bg-navy text-cream overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-5 lg:gap-gutter-2xl relative z-10">
          <div className="grid grid-cols-12 gap-4 lg:gap-gutter-lg items-end">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-3">
              <SectionHeader
                tone="dark"
                badge={copy.bobaBadge}
                badgeColor="turquoise"
                accent={copy.bobaAccent}
                title={copy.bobaTitle}
                className="gap-3"
              />
            </div>
            <div className="hidden lg:block col-span-4">
              <p className="font-body text-body-lg text-turquoise-soft text-pretty">{copy.bobaSub}</p>
            </div>
          </div>

          {/* Editorial Bubble Tea Triptych */}
          <div className="grid grid-cols-12 gap-5 lg:gap-gutter-xl items-center">
            {BUBBLE_TEAS.slice(0, 3).map((tea, index) => {
              const isCenter = index === 1;
              return (
                <div key={tea.id} className="col-span-12 md:col-span-4 flex flex-col gap-3 lg:gap-4">
                  <div className="relative">
                    <BodaImage
                      src={tea.image}
                      alt={tea.name[lang]}
                      className={`w-full object-cover rounded-lg lg:rounded-none ${
                        tea.roundedClass === 'rounded-t-full' ? 'lg:rounded-t-full' : 'lg:rounded-b-full'
                      } border-2 ${tea.borderColor} ${
                        isCenter ? 'h-72 lg:h-[490px]' : 'h-72 lg:h-[420px]'
                      }`}
                    />
                    <div
                      className={`hidden lg:block absolute ${
                        isCenter ? 'top-5 right-4' : index === 0 ? '-bottom-3 left-4' : '-bottom-3 right-4'
                      }`}
                    >
                      <Badge
                        color={TEA_BADGE_COLORS[tea.id] ?? 'turquoise'}
                        arabic
                        className="px-4 py-1 sticker-tilt"
                      >
                        {tea.sticker}
                      </Badge>
                    </div>
                  </div>
                  <h3 className="font-headline text-headline-sm lg:text-headline-md text-cream lg:pt-2">
                    {tea.name[lang]}
                  </h3>
                  <p className="font-body text-body-sm lg:text-body-md text-cream/80">
                    {tea.description[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WAVY ORGANIC DIVIDER (Desktop) */}
      <div className="hidden lg:block w-full overflow-hidden leading-none bg-navy">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-14 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 36C240 0 480 72 720 36C960 0 1200 72 1440 36V72H0V36Z"
            fill="#FCF7ED"
          />
          <path
            d="M0 36C240 0 480 72 720 36C960 0 1200 72 1440 36"
            stroke="#162B44"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* 7. BRAND EXPERIENCE */}
      <section id="experience" className="py-10 lg:py-section bg-light-surface">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin">
          <div className="grid grid-cols-12 gap-5 lg:gap-gutter-xl items-center">
            {/* Desktop Staggered Photos */}
            <div className="hidden lg:grid col-span-7 grid-cols-12 gap-gutter-md items-end">
              <div className="col-span-7">
                <BodaImage
                  src={BODA_IMAGES.shopPrepEssaouira}
                  alt="Préparation artisanale des glaces au comptoir BODA Essaouira"
                  className="w-full h-[420px] object-cover rounded-lg border-2 border-navy sticker-shadow"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-gutter-md">
                <div className="rounded-md bg-mango border-2 border-navy p-4 sticker-shadow">
                  <span dir="rtl" className="block font-arabic text-arabic-display text-on-mango leading-tight">
                    و صافي
                  </span>
                  <span className="block font-body text-body-sm text-on-mango mt-1">{copy.expNote}</span>
                </div>
                <BodaImage
                  src={BODA_IMAGES.storefrontEssaouira}
                  alt="Façade colorée de la boutique BODA بوظة à Essaouira"
                  className="w-full h-56 object-cover rounded-lg border-2 border-navy sticker-shadow"
                />
              </div>
            </div>

            {/* Editorial Story */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 lg:gap-gutter-lg">
              <span className="font-body text-label-sm lg:text-label-md uppercase text-light-on-surface-variant tracking-wider">
                {copy.expKicker}
              </span>
              <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-navy text-balance">
                {copy.expTitle}
              </h2>

              <div className="flex lg:hidden flex-col gap-4">
                <BodaImage
                  src={BODA_IMAGES.shopPrepEssaouira}
                  alt="Préparation chez BODA Essaouira"
                  className="w-full h-64 object-cover rounded-lg border-2 border-navy sticker-shadow"
                />
                <BodaImage
                  src={BODA_IMAGES.storefrontEssaouira}
                  alt="Boutique BODA Essaouira"
                  className="w-full h-44 object-cover rounded-lg border-2 border-navy"
                />
              </div>

              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
                {copy.expBody}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Badge color="turquoiseSoft" className="text-navy px-4 py-2">
                  {copy.values[0]}
                </Badge>
                <Badge color="pinkSoft" className="text-navy px-4 py-2">
                  {copy.values[1]}
                </Badge>
                <Badge color="lavenderSoft" className="text-navy px-4 py-2">
                  {copy.values[2]}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM GALLERY */}
      <section id="galerie" className="py-10 lg:py-section bg-mango-soft border-y-2 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-5 lg:gap-gutter-xl">
          <div className="flex flex-wrap items-center lg:items-end justify-between gap-4 lg:gap-gutter-lg">
            <div className="flex flex-col gap-1 lg:gap-2">
              <span className="hidden lg:inline font-body text-label-md uppercase text-on-mango-soft tracking-wider">
                {BODA_LOCATION.instagramHandle}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-navy">
                {copy.galTitle}
              </h2>
            </div>

            <a
              href={BODA_LOCATION.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('instagram_click', { source: 'home_gallery' })}
              className="inline-flex items-center gap-2.5 rounded-full bg-pink lg:bg-navy text-on-pink lg:text-cream border-2 border-navy px-4 py-2 lg:px-6 lg:py-3 lg:sticker-shadow transition-transform duration-150 hover:-translate-y-0.5"
            >
              <Camera className="hidden lg:inline w-4 h-4" aria-hidden="true" />
              <span className="font-body text-label-sm lg:text-label-lg">
                <span className="lg:hidden">{BODA_LOCATION.instagramHandle}</span>
                <span className="hidden lg:inline">{copy.galCta}</span>
              </span>
            </a>
          </div>

          <div className="grid grid-cols-12 gap-3 lg:gap-gutter-md">
            <div className="col-span-6 md:col-span-5">
              <BodaImage
                src={BODA_IMAGES.caramelLatteBoba}
                alt="Bubble tea BODA و صافي"
                className="w-full h-44 lg:h-96 object-cover rounded-md lg:rounded-lg border-2 border-navy lg:sticker-shadow hover-lift"
              />
            </div>
            <div className="col-span-6 md:col-span-3 flex flex-col gap-gutter-md">
              <BodaImage
                src={BODA_IMAGES.agrumesTheVertBoba}
                alt="Boisson glacée بوظة"
                className="w-full h-44 object-cover rounded-md border-2 border-navy hover-lift"
              />
              <BodaImage
                src={BODA_IMAGES.taCreationMenu}
                alt="Menu Ta Création"
                className="hidden lg:block w-full h-48 object-cover rounded-md border-2 border-navy"
              />
            </div>
            <div className="hidden md:block md:col-span-4">
              <BodaImage
                src={BODA_IMAGES.hibiscusBerryBoba}
                alt="Boisson berry هادشي بنين"
                className="w-full h-96 object-cover rounded-lg border-2 border-navy sticker-shadow hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8.5 SOCIAL PROOF */}
      <SocialProof />

      {/* 9. VISIT US */}
      <section id="visite" className="py-10 lg:py-section bg-turquoise-soft lg:bg-light-surface border-t-2 lg:border-t-0 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin">
          <div className="lg:rounded-xl lg:bg-turquoise-soft lg:border-2 lg:border-navy lg:p-gutter-2xl lg:sticker-shadow-lg grid grid-cols-12 gap-5 lg:gap-gutter-xl items-center">
            <div className="col-span-12 lg:col-span-6 flex flex-col gap-4 lg:gap-gutter-lg">
              <SectionHeader
                badge={copy.visitBadge}
                badgeColor="turquoise"
                badgeShadow
                accent={copy.visitAccent}
                title={copy.visitTitle}
                className="hidden lg:flex"
              />

              <div className="rounded-md bg-cream border-2 border-navy p-4 lg:p-5 flex items-center lg:items-start gap-3 lg:gap-4">
                <span className="inline-flex items-center justify-center w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-mango border-2 border-navy shrink-0">
                  <MapPin className="w-5 h-5 text-on-mango" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-0.5 lg:gap-1">
                  <span className="font-headline text-body-lg lg:text-headline-sm font-bold text-navy">
                    {BODA_LOCATION.address}
                  </span>
                  <span className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant">
                    {BODA_LOCATION.city}
                  </span>
                  <span className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant">
                    {BODA_LOCATION.hours[lang]}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:gap-gutter-md">
                <a
                  href={BODA_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('get_directions', { source: 'home_visit' })}
                  className="w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-navy text-cream border-2 border-navy px-6 py-3 lg:py-3.5 sticker-shadow transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span className="font-body text-label-lg">{copy.directions}</span>
                </a>

                <a
                  href={BODA_LOCATION.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('instagram_click', { source: 'home_visit' })}
                  className="hidden lg:inline-flex items-center gap-2.5 rounded-full bg-pink text-on-pink border-2 border-navy px-6 py-3.5 sticker-shadow transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <AtSign className="w-4 h-4" aria-hidden="true" />
                  <span className="font-body text-label-lg">boda.essaouira</span>
                </a>
              </div>
            </div>

            <div className="hidden lg:flex col-span-6 flex-col gap-gutter-md">
              <div className="relative rounded-lg bg-cream border-2 border-navy overflow-hidden p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-body text-label-md text-navy">{copy.mapCaption}</span>
                  <Badge color="turquoise" border="navyThin" size="xs" className="px-3 lg:border">
                    44000
                  </Badge>
                </div>
                <EssaouiraMap variant="compact" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
