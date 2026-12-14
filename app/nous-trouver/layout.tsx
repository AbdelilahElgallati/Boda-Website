import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nous Trouver — 29 Avenue de l\u2019Istiqlal, Essaouira',
  description:
    'Horaires, itinéraire Google Maps et infos pratiques pour retrouver BODA, 29 Avenue de l\u2019Istiqlal, Essaouira 44000.',
  alternates: { canonical: '/nous-trouver' },
};

export default function NousTrouverLayout({ children }: { children: React.ReactNode }) {
  return children;
}
