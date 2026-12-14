import type { Metadata } from 'next';
import { Bricolage_Grotesque, Cairo, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageProvider';
import { BodaHeader } from '@/components/BodaHeader';
import { BodaFooter } from '@/components/BodaFooter';
import { Analytics } from '@/components/Analytics';
import { BODA_LOCATION } from '@/lib/boda-data';
import { getSiteUrl } from '@/lib/site';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'BODA — بوظة | Glaces & Bubble Tea à Essaouira',
    template: '%s | BODA Essaouira',
  },
  description:
    "Glaces soft serve artisanales, toppings gourmands, créations sur mesure et bubble tea au cœur d'Essaouira, 29 Avenue de l'Istiqlal.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'BODA — بوظة | Glaces & Bubble Tea à Essaouira',
    description:
      "Glaces soft serve artisanales, toppings gourmands, créations sur mesure et bubble tea au cœur d'Essaouira.",
    type: 'website',
    locale: 'fr_MA',
    siteName: 'BODA Essaouira',
    images: [
      {
        url: '/images/heroSoftServe.png',
        width: 1200,
        height: 630,
        alt: 'Glace soft serve BODA 50/50 avec toppings croustillants',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BODA — بوظة | Glaces & Bubble Tea à Essaouira',
    description:
      "Glaces soft serve artisanales, toppings gourmands, créations sur mesure et bubble tea au cœur d'Essaouira.",
    images: ['/images/heroSoftServe.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'FoodEstablishment',
  name: 'BODA',
  alternateName: 'BODA بوظة',
  description:
    "Glaces soft serve artisanales, toppings gourmands, créations sur mesure et bubble tea au cœur d'Essaouira.",
  servesCuisine: ['Ice Cream', 'Bubble Tea'],
  priceRange: '$',
  image: ['/images/bodalogo.png', '/images/heroSoftServe.png'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '29 Avenue de l\u2019Istiqlal',
    addressLocality: 'Essaouira',
    postalCode: '44000',
    addressCountry: 'MA',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 31.5085, longitude: -9.7595 },
  openingHours: 'Mo-Su 12:00-22:00',
  sameAs: [BODA_LOCATION.instagramUrl],
  url: '/',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`scroll-smooth ${bricolage.variable} ${cairo.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-turquoise selection:text-on-turquoise"
        suppressHydrationWarning
      >
        <Analytics />
        <script
          type="application/ld+json"
          // Structured data is generated locally, never from user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a href="#contenu" className="skip-link font-body">
          Aller au contenu · Skip to content
        </a>
        <LanguageProvider>
          <div className="min-h-screen w-full overflow-x-hidden flex flex-col">
            <BodaHeader />
            <div className="flex-1">{children}</div>
            <BodaFooter />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
