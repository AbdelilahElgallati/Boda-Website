'use client';

import React from 'react';
import { ChevronDown, MapPin, Navigation } from 'lucide-react';
import { BODA_IMAGES, BODA_LOCATION } from '@/lib/boda-data';
import { VISIT_COPY } from '@/lib/copy';
import { useLanguage } from '@/components/LanguageProvider';
import { BodaImage } from '@/components/BodaImage';
import { EssaouiraMap } from '@/components/EssaouiraMap';
import { Badge } from '@/components/Badge';
import { PageHero } from '@/components/PageHero';
import { track } from '@/lib/analytics';

export default function NousTrouverPage() {
  const { lang } = useLanguage();
  const copy = VISIT_COPY[lang];

  return (
    <main id="contenu">
      {/* 1. HERO + AUTHENTIC STOREFRONT */}
      <PageHero
        sectionClassName="bg-turquoise-soft pt-6 pb-8 lg:py-section border-b-2 border-navy"
        badge={copy.heroBadge}
        badgeColor="turquoise"
        badgeClassName="lg:sticker-shadow"
        accent={copy.heroAccent}
        title={copy.heroTitle}
        subtitle={copy.heroSub}
        subtitleClassName="hidden lg:block text-body-lg text-on-turquoise-soft max-w-lg"
        contentClassName="col-span-12 lg:col-span-6 flex flex-col gap-5 lg:gap-gutter-lg"
        mediaClassName="hidden lg:flex col-span-6 flex-col gap-gutter-md"
        media={
          <>
            <BodaImage
              src={BODA_IMAGES.storefrontEssaouira}
              alt="Devanture authentique BODA بوظة au 29 Avenue de l'Istiqlal à Essaouira"
              className="w-full h-72 object-cover rounded-lg border-2 border-navy sticker-shadow-lg"
            />
            <BodaImage
              src={BODA_IMAGES.shopPrepEssaouira}
              alt="Comptoir intérieur et préparation des glaces chez BODA Essaouira"
              className="w-full h-60 object-cover rounded-lg border-2 border-navy sticker-shadow"
            />
          </>
        }
      >
        <div className="lg:hidden">
          <BodaImage
            src={BODA_IMAGES.storefrontEssaouira}
            alt="Devanture BODA بوظة à Essaouira"
            className="w-full h-48 object-cover rounded-lg border-2 border-navy sticker-shadow"
          />
        </div>

        {/* Address + Hours Block */}
        <div className="rounded-lg bg-cream border-2 border-navy p-4 lg:p-5 flex items-center lg:items-start gap-3 lg:gap-4 lg:sticker-shadow">
          <span className="inline-flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-pink text-on-pink border-2 border-navy shrink-0">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-headline text-body-lg lg:text-headline-sm font-bold text-navy">
              {BODA_LOCATION.address}
            </p>
            <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant">
              {BODA_LOCATION.cityFr}
            </p>
            <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant mt-1">
              {BODA_LOCATION.hours[lang]}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <a
            href={BODA_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('get_directions', { source: 'visit_hero' })}
            className="w-full lg:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 rounded-full bg-navy text-cream border-2 border-navy px-6 lg:px-7 py-3.5 lg:py-4 sticker-shadow font-body text-label-lg hover:bg-mango hover:text-on-mango transition-colors"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>{copy.directions}</span>
          </a>

          <a
            href={BODA_LOCATION.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('instagram_click', { source: 'visit_hero' })}
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-pink text-on-pink border-2 border-navy px-6 py-4 sticker-shadow font-body text-label-lg hover:bg-cream transition-colors"
          >
            <span>{BODA_LOCATION.instagramHandle}</span>
          </a>
        </div>
      </PageHero>

      {/* 2. CREATIVELY STYLED MAP SECTION */}
      <section className="bg-light-surface py-8 lg:py-section border-b-2 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin grid grid-cols-12 gap-5 lg:gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-7">
            <div className="rounded-lg lg:rounded-xl bg-cream border-2 border-navy p-4 lg:p-5 lg:sticker-shadow-lg">
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <span className="font-headline text-body-lg lg:text-headline-sm font-bold text-navy">
                  <span className="lg:hidden">{copy.mapTitleMobile}</span>
                  <span className="hidden lg:inline">{copy.mapTitle}</span>
                </span>
                <Badge color="turquoise" border="navyThin" size="xs" className="px-3 lg:border">
                  <span className="lg:hidden">44000</span>
                  <span className="hidden lg:inline">Essaouira 44000</span>
                </Badge>
              </div>
              <EssaouiraMap variant="large" />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-lg">
            <a
              href={BODA_LOCATION.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('instagram_click', { source: 'visit_map_mobile' })}
              className="lg:hidden w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-pink text-on-pink border-2 border-navy px-6 py-3 sticker-shadow font-body text-label-lg"
            >
              <span>{copy.mobileInstaBtn}</span>
            </a>

            <div className="lg:hidden rounded-lg bg-pink-soft border-2 border-navy p-4 flex flex-col gap-1">
              <span className="font-body text-label-md text-navy">{BODA_LOCATION.hours[lang]}</span>
              <span className="font-body text-body-sm text-on-pink-soft">
                {BODA_LOCATION.hoursNote[lang]}
              </span>
            </div>

            <div className="hidden lg:flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-display-lg text-navy">{copy.mapSideTitle}</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {copy.mapSideBody}
              </p>
              <div className="rounded-lg bg-pink-soft border-2 border-navy p-5 flex flex-col gap-2">
                <span className="font-headline text-headline-sm text-navy">{copy.hoursTitle}</span>
                <p className="font-body text-body-lg font-bold text-navy">
                  {BODA_LOCATION.hours[lang]}
                </p>
                <p className="font-body text-body-md text-on-pink-soft">
                  {BODA_LOCATION.hoursNote[lang]}
                </p>
                <p className="font-body text-body-md text-on-pink-soft">
                  {copy.hoursBodyPrefix}{' '}
                  <a
                    href={BODA_LOCATION.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold"
                  >
                    {BODA_LOCATION.instagramHandle}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISITOR FAQ */}
      <section className="bg-pink-soft py-8 lg:py-section border-b-2 border-navy">
        <div className="max-w-[960px] mx-auto px-5 lg:px-page-margin flex flex-col gap-4 lg:gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="hidden lg:inline font-body text-label-md uppercase text-on-pink-soft">
                {copy.faqKicker}
              </span>
              <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-navy">
                {copy.faqTitle}
              </h2>
            </div>
            <span dir="rtl" className="hidden lg:inline font-arabic text-arabic-display text-navy">
              اختار(ي)
            </span>
          </div>

          <div className="divide-y-2 divide-navy border-y-2 border-navy">
            {copy.faqs.map((faq) => (
              <details key={faq.q} open={faq.defaultOpen} className="py-4 lg:py-6 group">
                <summary className="font-headline text-body-lg lg:text-headline-md font-bold text-navy cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <ChevronDown
                    className="w-5 h-5 text-navy shrink-0 transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="font-body text-body-sm lg:text-body-lg text-on-pink-soft mt-2 lg:mt-4 max-w-2xl text-pretty">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PLAYFUL CLOSING INVITATION */}
      <section className="bg-navy text-cream py-8 lg:py-section">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-wrap items-center justify-between gap-4 lg:gap-gutter-xl">
          <div className="flex flex-col gap-3">
            <span dir="rtl" className="font-arabic text-arabic-display-mobile lg:text-display-lg text-turquoise">
              بصحتك!
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-xl text-cream">
              {copy.closingTitle}
            </h2>
          </div>
          <a
            href={BODA_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('get_directions', { source: 'visit_closing' })}
            className="hidden lg:inline-flex items-center gap-3 rounded-full bg-turquoise text-on-turquoise border-2 border-cream px-8 py-4 font-body text-label-lg hover:bg-mango hover:text-on-mango transition-colors"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>{copy.directions}</span>
          </a>
        </div>
      </section>
    </main>
  );
}
