import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Notre Univers — Créativité, gourmandise & sur-mesure',
  description:
    'Le concept BODA : composer la glace qui te ressemble, préparée devant toi, entre stickers marocains et esprit d\u2019Essaouira.',
  alternates: { canonical: '/notre-univers' },
};

export default function NotreUniversLayout({ children }: { children: React.ReactNode }) {
  return children;
}
