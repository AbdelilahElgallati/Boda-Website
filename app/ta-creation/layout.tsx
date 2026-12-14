import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ta Création BODA — Compose ta glace',
  description:
    '1 base glacée, 2 toppings au choix et 1 sauce généreuse : compose ta création BODA et montre-la au comptoir, 29 Avenue de l\u2019Istiqlal, Essaouira.',
  alternates: { canonical: '/ta-creation' },
};

export default function TaCreationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
