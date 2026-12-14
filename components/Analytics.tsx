'use client';

import { useEffect } from 'react';

/**
 * Loads GA4 only when NEXT_PUBLIC_GA_ID is set, with IP anonymization.
 * Without the env var nothing is injected and `track()` stays a no-op shell.
 */
export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    if (!gaId) return;
    if (document.getElementById('boda-ga-script')) return;

    const script = document.createElement('script');
    script.id = 'boda-ga-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    }
    window.gtag = gtag as typeof window.gtag;
    gtag('js', new Date());
    gtag('config', gaId, { anonymize_ip: true });
  }, [gaId]);

  return null;
}
