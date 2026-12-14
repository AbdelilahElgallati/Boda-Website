'use client';

import React from 'react';
import { AtSign, Star } from 'lucide-react';
import { SOCIAL_COPY } from '@/lib/copy';
import { REVIEWS, SOCIAL_LINKS } from '@/lib/social';
import { useLanguage } from './LanguageProvider';
import { Badge } from './Badge';
import { SectionHeader } from './SectionHeader';
import { track } from '@/lib/analytics';

/**
 * Social proof section: Instagram hub (always) + customer reviews (rendered
 * automatically once real, permission-cleared quotes are added to lib/social.ts).
 */
export function SocialProof() {
  const { lang } = useLanguage();
  const copy = SOCIAL_COPY[lang];

  return (
    <section id="avis" className="bg-light-surface py-10 lg:py-section border-b-2 border-navy">
      <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin flex flex-col gap-6 lg:gap-gutter-2xl">
        <SectionHeader
          badge={REVIEWS.length > 0 ? `${copy.reviewsBadge} · ${REVIEWS.length}` : copy.badge}
          badgeColor="mango"
          title={copy.title}
          subtitle={copy.subtitle}
        />

        {REVIEWS.length > 0 && (
          <div className="grid gap-4 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <figure
                key={review.author + review.quote[lang]}
                className="rounded-lg bg-cream border-2 border-navy p-5 flex flex-col gap-3"
              >
                <span className="flex items-center gap-1" aria-label={`${review.rating}/5`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-navy fill-navy" aria-hidden="true" />
                  ))}
                </span>
                <blockquote className="font-body text-body-md text-navy text-pretty">
                  «&nbsp;{review.quote[lang]}&nbsp;»
                </blockquote>
                <figcaption className="font-headline text-label-md text-on-turquoise-soft">
                  {review.author}
                  {review.handle ? ` · ${review.handle}` : ''}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <a
          href={SOCIAL_LINKS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('instagram_click', { source: 'social_proof' })}
          className="self-start inline-flex items-center gap-3 rounded-full bg-navy text-cream border-2 border-navy px-6 lg:px-8 py-4 sticker-shadow font-body text-label-lg hover:bg-turquoise hover:text-on-turquoise transition-colors"
        >
          <AtSign className="w-4 h-4" aria-hidden="true" />
          <span>{copy.followCta}</span>
        </a>
      </div>
    </section>
  );
}
