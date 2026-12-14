import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'La Carte — Glaces, Toppings & Bubble Tea',
  description:
    'Soft serve turbiné à la minute, quatre familles de toppings, sauces maison et bubble tea préparés chaque jour à Essaouira.',
  alternates: { canonical: '/menu' },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
