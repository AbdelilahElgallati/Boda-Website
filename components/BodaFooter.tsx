'use client';

import React from 'react';
import Link from 'next/link';
import { BODA_LOCATION } from '@/lib/boda-data';
import { FOOTER_COPY } from '@/lib/copy';
import { NAV_LABELS, useLanguage } from './LanguageProvider';
import { Badge } from './Badge';

export function BodaFooter() {
  const { lang } = useLanguage();
  const labels = NAV_LABELS[lang];
  const copy = FOOTER_COPY[lang];

  return (
    <footer className="bg-navy text-cream border-t-2 border-cream/20 pt-12 pb-10 lg:pt-section lg:pb-gutter-xl">
      <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-6 lg:gap-gutter-2xl">
        {/* Oversized Brand Typography */}
        <div className="flex flex-wrap items-center lg:items-baseline justify-between gap-4 lg:gap-gutter-lg lg:border-b-2 lg:border-cream/20 lg:pb-gutter-xl">
          <div className="flex items-center lg:items-baseline gap-4 lg:gap-5 w-full lg:w-auto justify-between lg:justify-start">
            <span className="font-headline text-display-lg-mobile lg:text-display-xl text-cream tracking-tight">
              BODA
            </span>
            <span dir="rtl" className="font-arabic text-arabic-display-mobile lg:text-display-lg text-turquoise">
              بوظة
            </span>
          </div>
          <Badge
            color="mango"
            border="cream"
            arabic
            className="px-5 py-2 lg:px-6 lg:py-2.5 lg:text-arabic-display"
          >
            BODA و صافي.
          </Badge>
        </div>

        {/* Desktop 3-Column Footer */}
        <div className="hidden md:grid grid-cols-12 gap-gutter-xl">
          <div className="col-span-4 flex flex-col gap-3">
            <span className="font-body text-label-md text-turquoise uppercase">{copy.addressLabel}</span>
            <p className="font-body text-body-md text-cream">
              {BODA_LOCATION.address}
              <br />
              {BODA_LOCATION.city}
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <span className="font-body text-label-md text-pink uppercase">{copy.hoursLabel}</span>
              <p className="font-body text-body-md text-cream">{BODA_LOCATION.hours[lang]}</p>
              <p className="font-body text-body-sm text-cream/70">{BODA_LOCATION.hoursNote[lang]}</p>
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-3">
            <span className="font-body text-label-md text-pink uppercase">{copy.navLabel}</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/" className="font-body text-body-md text-cream hover:text-turquoise transition-colors">
                {labels.home}
              </Link>
              <Link href="/menu" className="font-body text-body-md text-cream hover:text-turquoise transition-colors">
                {labels.menu}
              </Link>
              <Link
                href="/ta-creation"
                className="font-body text-body-md text-cream hover:text-turquoise transition-colors"
              >
                {labels.create}
              </Link>
              <Link
                href="/notre-univers"
                className="font-body text-body-md text-cream hover:text-turquoise transition-colors"
              >
                {labels.universe}
              </Link>
              <Link
                href="/nous-trouver"
                className="font-body text-body-md text-cream hover:text-turquoise transition-colors"
              >
                {labels.visit}
              </Link>
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-3">
            <span className="font-body text-label-md text-mango uppercase">{copy.instagramLabel}</span>
            <a
              href={BODA_LOCATION.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-headline text-headline-sm text-cream hover:text-mango transition-colors"
            >
              {BODA_LOCATION.instagramHandle}
            </a>
          </div>
        </div>

        {/* Mobile Compact Address + Links */}
        <div className="md:hidden flex flex-col gap-3">
          <p className="font-body text-body-sm text-cream/80">
            {BODA_LOCATION.address}, {BODA_LOCATION.city}
          </p>
          <div className="flex flex-col gap-1">
            <p className="font-body text-body-sm text-cream">{BODA_LOCATION.hours[lang]}</p>
            <p className="font-body text-label-sm text-cream/60">{BODA_LOCATION.hoursNote[lang]}</p>
          </div>
          <a
            href={BODA_LOCATION.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-headline text-body-lg font-bold text-mango"
          >
            {BODA_LOCATION.instagramHandle}
          </a>
        </div>

        <div className="hidden md:flex pt-4 flex-wrap items-center justify-between gap-4 text-body-sm text-cream/70">
          <span>{copy.copyright}</span>
          <span>29 Avenue de l&apos;Istiqlal, Essaouira 44000</span>
        </div>
      </div>
    </footer>
  );
}
