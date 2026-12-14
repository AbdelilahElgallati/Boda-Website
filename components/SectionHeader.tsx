import React from 'react';
import { Badge, BadgeBorder, BadgeColor } from './Badge';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  badge?: React.ReactNode;
  badgeColor?: BadgeColor;
  badgeBorder?: BadgeBorder;
  badgeShadow?: boolean;
  /** Hides the badge on desktop (used by headers that swap the badge for an index number). */
  badgeHiddenOnDesktop?: boolean;
  /** Arabic accent word rendered next to the badge. */
  accent?: string;
  /** Hides the Arabic accent on mobile (desktop-only accents). */
  accentHiddenOnMobile?: boolean;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  subtitleClassName?: string;
  /** Dark sections (navy backgrounds) switch title/subtitle/accent colors. */
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  /** Heading level of the title (defaults to h2). */
  level?: 1 | 2 | 3;
  className?: string;
}

export function SectionHeader({
  badge,
  badgeColor = 'turquoise',
  badgeBorder,
  badgeShadow = false,
  badgeHiddenOnDesktop = false,
  accent,
  accentHiddenOnMobile = false,
  title,
  subtitle,
  subtitleClassName,
  tone = 'light',
  align = 'left',
  level = 2,
  className,
}: SectionHeaderProps) {
  const Heading = (`h${level}` as unknown) as 'h1' | 'h2' | 'h3';

  return (
    <div
      className={cn(
        'flex flex-col gap-3 lg:gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className
      )}
    >
      {(badge || accent) && (
        <div className="flex items-center justify-between lg:justify-start gap-3 w-full">
          {badge && (
            <Badge
              color={badgeColor}
              border={badgeBorder ?? (tone === 'dark' ? 'creamThin' : 'navy')}
              shadow={badgeShadow}
              className={badgeHiddenOnDesktop ? 'lg:hidden' : undefined}
            >
              {badge}
            </Badge>
          )}
          {accent && (
            <span
              dir="rtl"
              className={cn(
                'font-arabic text-arabic-accent',
                tone === 'dark' ? 'text-turquoise' : 'text-navy',
                accentHiddenOnMobile && 'hidden lg:inline'
              )}
            >
              {accent}
            </span>
          )}
        </div>
      )}

      <Heading
        className={cn(
          'font-headline text-display-lg-mobile lg:text-display-lg text-balance',
          tone === 'dark' ? 'text-cream' : 'text-navy'
        )}
      >
        {title}
      </Heading>

      {subtitle && (
        <p
          className={cn(
            'font-body text-body-md lg:text-body-lg max-w-2xl text-pretty',
            tone === 'dark' ? 'text-turquoise-soft' : 'text-light-on-surface-variant',
            subtitleClassName
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
