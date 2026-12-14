/**
 * Vendor-neutral analytics facade.
 *
 * Events are dispatched as `boda:analytics` CustomEvents and forwarded to GA4
 * when NEXT_PUBLIC_GA_ID is configured (see components/Analytics.tsx). In
 * development they are logged to the console so wiring can be verified without
 * a third-party account.
 */

export type AnalyticsParams = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function track(event: string, params: AnalyticsParams = {}) {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  } else if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.debug('[analytics]', event, params);
  }

  window.dispatchEvent(
    new CustomEvent('boda:analytics', { detail: { event, params } })
  );
}
