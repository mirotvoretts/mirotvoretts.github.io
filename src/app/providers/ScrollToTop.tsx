import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface ScrollState {
  scrollTo?: string;
}

interface ScrollDriver {
  resize: () => void;
  scrollTo: (target: HTMLElement) => void;
}

type LenisWindow = Window & { __lenis?: ScrollDriver };

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const lenis = (window as LenisWindow).__lenis;
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target);
    return;
  }
  target.scrollIntoView({ behavior: 'auto', block: 'start' });
}

export function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as ScrollState | null;
    if (!state?.scrollTo) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }
    const sectionId = state.scrollTo;
    const timer = window.setTimeout(() => scrollToSection(sectionId), 0);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.state]);

  return null;
}
