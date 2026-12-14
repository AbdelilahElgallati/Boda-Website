'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Lang, NAV_LABELS, useLanguage } from './LanguageProvider';
import { LANG_NAMES } from '@/lib/copy';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function BodaHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const drawerOpen = openPath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerWasOpen = useRef(false);

  const labels = NAV_LABELS[lang];

  const navItems = [
    { href: '/', label: labels.home },
    { href: '/menu', label: labels.menu },
    { href: '/ta-creation', label: labels.create },
    { href: '/notre-univers', label: labels.universe },
    { href: '/nous-trouver', label: labels.visit },
  ];

  useEffect(() => {
    if (drawerOpen) {
      drawerWasOpen.current = true;
      closeButtonRef.current?.focus();
      return;
    }
    if (drawerWasOpen.current) {
      drawerWasOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-light-surface border-b-2 border-navy">
        <div className="max-w-[1320px] mx-auto px-5 lg:px-page-margin h-16 lg:h-20 flex items-center justify-between gap-2 lg:gap-gutter-lg">
          {/* Brand Mark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 lg:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise rounded-full pr-2 shrink-0 whitespace-nowrap"
          >
            <Image
              src="/images/bodalogo.png"
              alt="BODA Logo"
              width={44}
              height={44}
              className="h-9 lg:h-11 w-auto transition-transform duration-150 group-hover:-rotate-6"
              priority
            />
          </Link>

          {/* Desktop Primary Links */}
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-gutter-xl">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'font-body text-label-lg text-navy transition-colors whitespace-nowrap shrink-0',
                    active
                      ? 'underline decoration-2 underline-offset-8 decoration-turquoise'
                      : 'hover:text-on-turquoise-soft'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Language Selector + Mobile Hamburger */}
          <div className="flex items-center gap-2 lg:gap-gutter-md shrink-0">
            <div
              role="group"
              aria-label="Sélecteur de langue"
              className="inline-flex items-center rounded-full bg-light-surface-container-low border-2 border-navy p-0.5 lg:p-1 gap-0.5 lg:gap-1"
            >
              {(['fr', 'en', 'ar'] as Lang[]).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    aria-label={LANG_NAMES[code]}
                    onClick={() => {
                      setLang(code);
                      track('language_change', { lang: code });
                    }}
                    className={cn(
                      'rounded-full px-2.5 lg:px-3 py-1 text-label-sm transition-colors cursor-pointer whitespace-nowrap shrink-0',
                      code === 'ar' ? 'font-arabic' : 'font-body',
                      active
                        ? 'bg-navy text-cream'
                        : 'text-navy hover:bg-turquoise-soft'
                    )}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setOpenPath(pathname)}
              aria-label="Ouvrir le menu"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-mango border-2 border-navy text-on-mango cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-turquoise p-6 flex flex-col justify-between lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu mobile"
          >
            <div className="flex items-center justify-between">
              <span className="font-headline text-headline-md text-on-turquoise">BODA بوظة</span>
              <button
                type="button"
                ref={closeButtonRef}
                onClick={() => setOpenPath(null)}
                aria-label="Fermer le menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream border-2 border-navy text-navy cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-5" aria-label="Navigation mobile">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenPath(null)}
                    className={cn(
                      'font-headline text-display-lg-mobile text-on-turquoise',
                      active && 'underline decoration-2 underline-offset-8'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t-2 border-navy pt-4 flex items-center justify-between gap-4">
              <span className="font-body text-body-sm text-on-turquoise">
                29 Av. de l&apos;Istiqlal, Essaouira
              </span>
              <span dir="rtl" className="font-arabic text-arabic-accent text-on-turquoise">
                BODA و صافي
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
