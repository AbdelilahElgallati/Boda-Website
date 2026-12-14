import React from 'react';
import { Badge, BadgeColor } from './Badge';
import { cn } from '@/lib/utils';

export interface PageHeroProps {
  /** Section-level classes: background, borders, paddings. */
  sectionClassName?: string;
  /** Classes of the badge row (e.g. the universe hero's bottom border strip). */
  badgeRowClassName?: string;
  badge?: React.ReactNode;
  badgeColor?: BadgeColor;
  badgeShadow?: boolean;
  /** Extra badge classes (e.g. "lg:sticker-shadow"). */
  badgeClassName?: string;
  /** Arabic accent word shown beside the badge. */
  accent?: string;
  title: React.ReactNode;
  /** Extra title classes (e.g. "lg:hero-poster-type", "lg:hero-univers-type"). */
  titleClassName?: string;
  subtitle?: React.ReactNode;
  subtitleClassName?: string;
  /** Left column classes (grid spans, alignment tweaks). */
  contentClassName?: string;
  /** CTA row rendered under the subtitle inside the left column. */
  actions?: React.ReactNode;
  /** Extra left-column content rendered after the actions (address cards, mobile photos). */
  children?: React.ReactNode;
  /** Right column content (photo stacks, side copy). */
  media?: React.ReactNode;
  /** Right column wrapper classes. */
  mediaClassName?: string;
  /** Grid classes, when a hero needs `items-start`, custom gaps, etc. */
  gridClassName?: string;
  /** Content rendered above the hero grid, inside the page container. */
  above?: React.ReactNode;
  /** Content rendered under the hero grid, full width (e.g. category navigation). */
  below?: React.ReactNode;
  level?: 1 | 2;
}

export function PageHero({
  sectionClassName,
  badgeRowClassName,
  badge,
  badgeColor = 'turquoise',
  badgeShadow = false,
  badgeClassName,
  accent,
  title,
  titleClassName,
  subtitle,
  subtitleClassName,
  contentClassName,
  actions,
  children,
  media,
  mediaClassName,
  gridClassName,
  above,
  below,
  level = 1,
}: PageHeroProps) {
  const Heading = level === 1 ? 'h1' : 'h2';

  return (
    <section
      className={cn(
        'bg-light-surface pt-6 pb-8 lg:pt-gutter-2xl lg:pb-section border-b-2 border-navy',
        sectionClassName
      )}
    >
      <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin">
        {above}

        <div className={cn('grid grid-cols-12 gap-5 lg:gap-gutter-xl items-center', gridClassName)}>
          <div
            className={cn(
              'flex flex-col gap-4 lg:gap-gutter-lg',
              contentClassName ?? 'col-span-12 lg:col-span-7'
            )}
          >
            {(badge || accent) && (
              <div
                className={cn(
                  'flex items-center justify-between lg:justify-start gap-3',
                  badgeRowClassName
                )}
              >
                {badge && (
                  <Badge color={badgeColor} shadow={badgeShadow} className={badgeClassName}>
                    {badge}
                  </Badge>
                )}
                {accent && (
                  <span
                    dir="rtl"
                    className="font-arabic text-arabic-accent lg:text-arabic-display text-navy"
                  >
                    {accent}
                  </span>
                )}
              </div>
            )}

            <Heading
              className={cn(
                'font-headline text-display-xl-mobile lg:text-display-xl text-navy text-balance',
                titleClassName
              )}
            >
              {title}
            </Heading>

            {subtitle && (
              <p
                className={cn(
                  'font-body text-body-md lg:text-body-lg text-light-on-surface-variant max-w-xl text-pretty',
                  subtitleClassName
                )}
              >
                {subtitle}
              </p>
            )}

            {actions}
            {children}
          </div>

          {media && <div className={cn(mediaClassName ?? 'col-span-12 lg:col-span-5')}>{media}</div>}
        </div>

        {below}
      </div>
    </section>
  );
}
