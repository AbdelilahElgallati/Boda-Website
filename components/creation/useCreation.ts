'use client';

import { useCallback, useMemo, useState, useSyncExternalStore } from 'react';
import { SAUCES_DATA, SOFT_SERVE_BASES, TOPPINGS_DATA } from '@/lib/boda-data';

export interface CreationState {
  base: string;
  toppings: string[];
  sauce: string | null;
}

const STORAGE_KEY = 'boda-creation';
const DEFAULT_STATE: CreationState = { base: 'Fleur de lait', toppings: [], sauce: null };
const DEFAULT_RAW = JSON.stringify(DEFAULT_STATE);

const listeners = new Set<() => void>();

function subscribeCreation(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getCreationSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || DEFAULT_RAW;
  } catch {
    return DEFAULT_RAW;
  }
}

function getServerCreationSnapshot(): string {
  return DEFAULT_RAW;
}

function parseCreation(raw: string): CreationState {
  try {
    const parsed = JSON.parse(raw) as Partial<CreationState>;
    return {
      base: parsed.base || DEFAULT_STATE.base,
      toppings: Array.isArray(parsed.toppings) ? parsed.toppings.slice(0, 2) : [],
      sauce: parsed.sauce || null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export interface CreationApi {
  state: CreationState;
  selectedBase: (typeof SOFT_SERVE_BASES)[number];
  selectedSauce: (typeof SAUCES_DATA)[number] | null;
  totalSelected: number;
  ticketShown: boolean;
  setTicketShown: (value: boolean) => void;
  setBase: (id: string) => void;
  toggleTopping: (id: string) => void;
  setSauce: (id: string | null) => void;
  reset: () => void;
}

/** Shared, localStorage-backed state of the "Ta Création BODA" builder. */
export function useCreation(): CreationApi {
  const rawState = useSyncExternalStore(
    subscribeCreation,
    getCreationSnapshot,
    getServerCreationSnapshot
  );
  const state = useMemo(() => parseCreation(rawState), [rawState]);
  const [ticketShown, setTicketShown] = useState(false);

  const persist = useCallback(
    (next: CreationState) => {
      setTicketShown(false);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors (private mode, quota, SSR).
      }
      listeners.forEach((cb) => cb());
    },
    []
  );

  const setBase = useCallback(
    (id: string) => {
      persist({ ...state, base: id });
    },
    [persist, state]
  );

  const toggleTopping = useCallback(
    (id: string) => {
      const exists = state.toppings.includes(id);
      const toppings = exists
        ? state.toppings.filter((item) => item !== id)
        : state.toppings.length >= 2
          ? [state.toppings[1], id]
          : [...state.toppings, id];
      persist({ ...state, toppings });
    },
    [persist, state]
  );

  const setSauce = useCallback(
    (id: string | null) => {
      persist({ ...state, sauce: id });
    },
    [persist, state]
  );

  const reset = useCallback(() => {
    persist(DEFAULT_STATE);
  }, [persist]);

  const selectedBase =
    SOFT_SERVE_BASES.find((b) => b.id === state.base) || SOFT_SERVE_BASES[0];
  const selectedSauce = SAUCES_DATA.find((s) => s.id === state.sauce) || null;
  const totalSelected =
    (state.base ? 1 : 0) + state.toppings.length + (state.sauce ? 1 : 0);

  return {
    state,
    selectedBase,
    selectedSauce,
    totalSelected,
    ticketShown,
    setTicketShown,
    setBase,
    toggleTopping,
    setSauce,
    reset,
  };
}

export function findToppingLabel(id: string, lang: 'fr' | 'en' | 'ar'): string {
  return TOPPINGS_DATA.find((t) => t.id === id)?.label[lang] || id;
}
