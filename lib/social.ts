import { BODA_LOCATION } from './boda-data';

export interface Review {
  author: string;
  /** Optional public handle, e.g. an Instagram username. */
  handle?: string;
  quote: { fr: string; en: string; ar: string };
  rating: 1 | 2 | 3 | 4 | 5;
}

/**
 * Real customer reviews to surface in the social proof section.
 * Keep this empty until quotes are collected with permission; the section then
 * renders them automatically. Never publish invented reviews.
 */
export const REVIEWS: Review[] = [];

export const SOCIAL_LINKS = {
  instagramUrl: BODA_LOCATION.instagramUrl,
  instagramHandle: BODA_LOCATION.instagramHandle,
} as const;
