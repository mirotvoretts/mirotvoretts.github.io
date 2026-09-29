import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useReducedMotion } from '../useReducedMotion';
import {
  defaultLocale,
  isLocale,
  localeStorageKey,
  type Locale,
  type Localized,
} from './locale';

interface LocaleContextValue {
  locale: Locale;
  switchLocale: (next: Locale) => void;
  t: <T>(value: Localized<T>) => T;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);

const fadeDuration = 280;

function readStoredLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(localeStorageKey);
    return isLocale(stored) ? stored : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

function storeLocale(locale: Locale) {
  try {
    window.localStorage.setItem(localeStorageKey, locale);
  } catch {
    return;
  }
}

interface LocaleProviderProps {
  children: ReactNode;
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setLocale] = useState<Locale>(readStoredLocale);
  const reduced = useReducedMotion();
  const timer = useRef<number>();

  useEffect(() => {
    document.documentElement.lang = locale;
    storeLocale(locale);
  }, [locale]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const switchLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      const root = document.documentElement;
      if (reduced) {
        setLocale(next);
        return;
      }
      window.clearTimeout(timer.current);
      root.dataset.localePhase = 'out';
      timer.current = window.setTimeout(() => {
        setLocale(next);
        root.dataset.localePhase = 'in';
        timer.current = window.setTimeout(() => {
          delete root.dataset.localePhase;
        }, fadeDuration);
      }, fadeDuration);
    },
    [locale, reduced],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      switchLocale,
      t: <T,>(localized: Localized<T>) => localized[locale],
    }),
    [locale, switchLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
