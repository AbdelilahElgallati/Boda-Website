import React from 'react';
import { cn } from '@/lib/utils';

export type BadgeColor =
  | 'turquoise'
  | 'pink'
  | 'mango'
  | 'lavender'
  | 'cream'
  | 'navy'
  | 'turquoiseSoft'
  | 'pinkSoft'
  | 'mangoSoft'
  | 'lavenderSoft';

export type BadgeBorder = 'navy' | 'navyThin' | 'cream' | 'creamThin';

export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

export interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  border?: BadgeBorder;
  size?: BadgeSize;
  /** Renders the badge with the Arabic sticker treatment (Cairo font + accent size, RTL). */
  arabic?: boolean;
  /** Adds the brand sticker shadow ('lg' for the large variant). */
  shadow?: boolean | 'lg';
  className?: string;
}

const colorClasses: Record<BadgeColor, string> = {
  turquoise: 'bg-turquoise text-on-turquoise',
  pink: 'bg-pink text-on-pink',
  mango: 'bg-mango text-on-mango',
  lavender: 'bg-lavender text-on-lavender',
  cream: 'bg-cream text-navy',
  navy: 'bg-navy text-cream',
  turquoiseSoft: 'bg-turquoise-soft text-on-turquoise-soft',
  pinkSoft: 'bg-pink-soft text-on-pink-soft',
  mangoSoft: 'bg-mango-soft text-on-mango-soft',
  lavenderSoft: 'bg-lavender-soft text-on-lavender-soft',
};

const borderClasses: Record<BadgeBorder, string> = {
  navy: 'border-2 border-navy',
  navyThin: 'border lg:border-2 border-navy',
  cream: 'border-2 border-cream',
  creamThin: 'border lg:border-2 border-cream',
};

const paddingClasses: Record<BadgeSize, string> = {
  xs: 'px-2.5 lg:px-3 py-0.5 lg:py-1',
  sm: 'px-3 py-1',
  md: 'px-3.5 lg:px-4 py-1',
  lg: 'px-4 lg:px-5 py-1.5 lg:py-2',
};

const textSizeClasses: Record<BadgeSize, string> = {
  xs: 'text-label-sm',
  sm: 'text-label-sm',
  md: 'text-label-sm lg:text-label-md',
  lg: 'text-label-md lg:text-label-lg',
};

export function Badge({
  children,
  color = 'turquoise',
  border = 'navy',
  size = 'md',
  arabic = false,
  shadow = false,
  className,
}: BadgeProps) {
  return (
    <span
      dir={arabic ? 'rtl' : undefined}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full',
        colorClasses[color],
        borderClasses[border],
        paddingClasses[size],
        arabic
          ? 'font-arabic text-arabic-accent leading-none'
          : cn('font-body', textSizeClasses[size]),
        shadow === true && 'sticker-shadow',
        shadow === 'lg' && 'sticker-shadow-lg',
        className
      )}
    >
      {children}
    </span>
  );
}
