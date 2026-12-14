'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BODA_IMAGES } from '@/lib/boda-data';
import { UNIVERS_COPY } from '@/lib/copy';
import { useLanguage } from '@/components/LanguageProvider';
import { BodaImage } from '@/components/BodaImage';
import { Badge } from '@/components/Badge';
import { SectionHeader } from '@/components/SectionHeader';
import { PageHero } from '@/components/PageHero';
import { track } from '@/lib/analytics';

export default function NotreUniversPage() {
  const { lang } = useLanguage();
  const copy = UNIVERS_COPY[lang];

  return (
    <main id="contenu">
      {/* 1. EDITORIAL HERO */}
      <PageHero
        above={
          <div className="flex items-center justify-between lg:pb-gutter-lg lg:border-b-2 lg:border-navy/15 mb-5 lg:mb-gutter-xl">
            <Badge color="pink" shadow>{copy.heroBadge}</Badge>
            <span
              dir="rtl"
              className="font-arabic text-arabic-accent lg:text-arabic-display text-navy"
            >
              {copy.heroAccent}
            </span>
          </div>
        }
        titleClassName="lg:hero-univers-type"
        title={
          <>
            {copy.heroTitle1}
            <br />
            {copy.heroTitle2}
          </>
        }
        subtitle={copy.heroBody}
        contentClassName="col-span-12 lg:col-span-7 flex flex-col gap-4 lg:gap-gutter-lg"
        mediaClassName="col-span-12 lg:col-span-5 relative"
        media={
          <>
            <BodaImage
              src={BODA_IMAGES.storefrontEssaouira}
              alt="Façade colorée BODA بوظة à Essaouira"
              className="w-full h-56 lg:h-[380px] object-cover rounded-t-full border-2 border-navy sticker-shadow lg:sticker-shadow-lg"
            />
            <div className="absolute -bottom-3 left-3 lg:-bottom-4 lg:-left-6 lg:-rotate-6">
              <Badge
                color="turquoise"
                arabic
                className="px-4 lg:px-5 py-1 lg:py-2.5 text-label-md lg:sticker-shadow sticker-tilt"
              >
                بوظة · Essaouira
              </Badge>
            </div>
          </>
        }
      />

      {/* 2. THE BODA CONCEPT */}
      <section className="bg-mango-soft py-8 lg:py-section border-b-2 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin grid grid-cols-12 gap-4 lg:gap-gutter-xl items-center">
          <div className="hidden lg:block col-span-5">
            <BodaImage
              src={BODA_IMAGES.taCreationMenu}
              alt="Le concept Ta Création BODA : 1 glace, 2 toppings, 1 sauce"
              className="w-full h-[460px] object-cover rounded-lg border-2 border-navy sticker-shadow-lg"
            />
          </div>

          <div className="col-span-12 lg:col-span-7 flex flex-col gap-4 lg:gap-gutter-lg">
            <SectionHeader
              badge={copy.conceptBadge}
              badgeColor="mango"
              title={copy.conceptTitle}
              className="gap-4 lg:gap-gutter-lg"
            />
            <div className="lg:hidden">
              <BodaImage
                src={BODA_IMAGES.taCreationMenu}
                alt="Menu Ta Création BODA"
                className="w-full h-64 object-cover rounded-lg border-2 border-navy"
              />
            </div>
            <p className="hidden lg:block font-body text-body-lg text-on-mango-soft max-w-xl text-pretty">
              {copy.conceptBody}
            </p>
            <div className="grid grid-cols-3 gap-2 lg:gap-4 pt-2 border-t-2 border-navy/20 text-center lg:text-left">
              {copy.conceptStats.map((stat) => (
                <div key={stat.title}>
                  <span className="block font-headline text-body-lg lg:text-headline-md font-bold text-navy">
                    {stat.title}
                  </span>
                  <span className="lg:hidden block font-body text-label-sm text-on-mango-soft">
                    {stat.mobileSub}
                  </span>
                  <span className="hidden lg:block font-body text-body-sm text-on-mango-soft">
                    {stat.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. BEHIND THE SCENES */}
      <section className="bg-turquoise-soft py-8 lg:py-section border-b-2 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin grid grid-cols-12 gap-4 lg:gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 lg:gap-gutter-lg">
            <SectionHeader
              badge={copy.btsBadge}
              badgeColor="turquoise"
              title={copy.btsTitle}
              className="gap-4 lg:gap-gutter-lg"
            />
            <div className="lg:hidden">
              <BodaImage
                src={BODA_IMAGES.shopPrepEssaouira}
                alt="Préparation au comptoir BODA"
                className="w-full h-60 object-cover rounded-lg border-2 border-navy sticker-shadow"
              />
            </div>
            <p className="font-body text-body-md lg:text-body-lg text-on-turquoise-soft text-pretty">
              {copy.btsBody}
            </p>
            <Badge color="cream" arabic className="self-start hidden lg:inline-block px-5 py-2">
              هادشي بنين
            </Badge>
          </div>
          <div className="hidden lg:block col-span-7">
            <BodaImage
              src={BODA_IMAGES.shopPrepEssaouira}
              alt="Préparation artisanale des glaces et toppings au comptoir BODA"
              className="w-full h-[460px] object-cover rounded-lg border-2 border-navy sticker-shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* 4. PACKAGING, ARABIC TYPOGRAPHY & BRAND PERSONALITY */}
      <section className="bg-navy text-cream py-10 lg:py-section">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-5 lg:gap-gutter-2xl">
          <div className="grid grid-cols-12 gap-4 lg:gap-gutter-lg items-end">
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-3">
              <SectionHeader
                tone="dark"
                badge={copy.stickersBadge}
                badgeColor="pink"
                title={copy.stickersTitle}
                className="gap-3"
              />
            </div>
            <div className="hidden lg:block col-span-5">
              <p className="font-body text-body-lg text-turquoise-soft text-pretty">
                {copy.stickersBody}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-gutter-lg items-center">
            <div className="flex flex-col gap-2 lg:gap-3">
              <BodaImage
                src={BODA_IMAGES.brownSugarBoba}
                alt="Gobelet BODA avec sticker turquoise بصحتك"
                className="w-full h-52 lg:h-96 object-cover rounded-t-full border-2 border-turquoise"
              />
              <span
                dir="rtl"
                className="font-arabic text-arabic-accent lg:text-arabic-display text-turquoise text-center"
              >
                بصحتك!
              </span>
            </div>
            <div className="flex flex-col gap-2 lg:gap-3">
              <BodaImage
                src={BODA_IMAGES.hibiscusBerryBoba}
                alt="Gobelet BODA avec sticker rose هادشي بنين"
                className="w-full h-52 lg:h-[440px] object-cover rounded-b-full border-2 border-pink"
              />
              <span
                dir="rtl"
                className="font-arabic text-arabic-accent lg:text-arabic-display text-pink text-center"
              >
                هادشي بنين
              </span>
            </div>
            <div className="hidden md:flex flex-col gap-3">
              <BodaImage
                src={BODA_IMAGES.caramelLatteBoba}
                alt="Gobelet BODA و صافي"
                className="w-full h-96 object-cover rounded-t-full border-2 border-mango"
              />
              <span dir="rtl" className="font-arabic text-arabic-display text-mango text-center">
                BODA و صافي
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* WAVY DIVIDER */}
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
            fill="#F4EEFF"
          />
          <path
            d="M0 36C240 0 480 72 720 36C960 0 1200 72 1440 36"
            stroke="#162B44"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* 5. ESSAOUIRA COASTAL ATMOSPHERE */}
      <section className="bg-lavender-soft py-8 lg:py-section lg:border-b-2 lg:border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-5 lg:gap-gutter-xl">
          <div className="grid grid-cols-12 gap-4 lg:gap-gutter-lg items-end">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-3">
              <SectionHeader
                badge={copy.coastBadge}
                badgeColor="lavender"
                title={copy.coastTitle}
                className="gap-3"
              />
            </div>
            <div className="hidden lg:block col-span-4">
              <p className="font-body text-body-md text-on-lavender-soft text-pretty">
                {copy.coastBody}
              </p>
            </div>
          </div>

          <BodaImage
            src={BODA_IMAGES.essaouiraCoastalVibe}
            alt="Glace BODA dans la lumière dorée d'Essaouira face à l'océan Atlantique"
            className="w-full h-52 lg:h-[460px] object-cover rounded-lg lg:rounded-xl border-2 border-navy sticker-shadow lg:sticker-shadow-lg"
          />

          {/* Mobile Closing CTA inside lavender section matching Mobile HTML */}
          <div className="lg:hidden rounded-lg bg-turquoise border-2 border-navy p-5 flex flex-col gap-4 sticker-shadow">
            <h3 className="font-headline text-headline-lg-mobile text-on-turquoise">
              {copy.ctaTitle}
            </h3>
            <Link
              href="/nous-trouver"
              onClick={() => track('cta_visit', { source: 'univers_mobile' })}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-navy text-cream border-2 border-navy px-5 py-3 font-body text-label-lg"
            >
              <span>{copy.ctaBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. IMMERSIVE PHOTO GALLERY & CLOSING CTA (Desktop) */}
      <section className="hidden lg:block bg-light-surface py-section">
        <div className="max-w-[1320px] mx-auto px-page-margin flex flex-col gap-gutter-2xl">
          <div className="grid grid-cols-12 gap-gutter-md items-end">
            <div className="col-span-6">
              <BodaImage
                src={BODA_IMAGES.heroSoftServe}
                alt="Soft serve BODA"
                className="w-full h-[420px] object-cover rounded-lg border-2 border-navy sticker-shadow hover-lift"
              />
            </div>
            <div className="col-span-3 flex flex-col gap-gutter-md">
              <div className="rounded-md bg-pink border-2 border-navy p-4 sticker-shadow">
                <span dir="rtl" className="block font-arabic text-arabic-accent text-on-pink">
                  بصحتك!
                </span>
                <span className="block font-body text-body-sm text-on-pink">
                  {copy.galleryStickerSub}
                </span>
              </div>
              <BodaImage
                src={BODA_IMAGES.agrumesTheVertBoba}
                alt="Boisson glacée بوظة"
                className="w-full h-[300px] object-cover rounded-lg border-2 border-navy"
              />
            </div>
            <div className="col-span-3">
              <BodaImage
                src={BODA_IMAGES.creationPistacheCup}
                alt="Coupe pistache crispy BODA"
                className="w-full h-[420px] object-cover rounded-t-full border-2 border-navy sticker-shadow hover-lift"
              />
            </div>
          </div>

          <div className="rounded-xl bg-turquoise border-2 border-navy p-gutter-2xl sticker-shadow-lg flex flex-wrap items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <span dir="rtl" className="font-arabic text-arabic-accent text-on-turquoise">
                مرحبا بكم
              </span>
              <h2 className="font-headline text-display-lg text-on-turquoise">{copy.ctaTitle}</h2>
            </div>
            <Link
              href="/nous-trouver"
              onClick={() => track('cta_visit', { source: 'univers_cta' })}
              className="inline-flex items-center gap-3 rounded-full bg-navy text-cream border-2 border-navy px-8 py-4 sticker-shadow font-body text-label-lg hover:bg-mango hover:text-on-mango transition-colors"
            >
              <span>{copy.ctaBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
