'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { PRESENTATION_SELECTOR } from './use-presentation-active';

const DESKTOP_EFFECTS = '(min-width: 0px)';

function subscribe(callback: () => void) {
  const media = window.matchMedia(DESKTOP_EFFECTS);
  media.addEventListener('change', callback);
  document.addEventListener('crazyflow-entry-change', callback);
  return () => {
    media.removeEventListener('change', callback);
    document.removeEventListener('crazyflow-entry-change', callback);
  };
}

function snapshot() {
  return window.matchMedia(DESKTOP_EFFECTS).matches && !document.querySelector(PRESENTATION_SELECTOR);
}

/** Defer optional effects until the opening has finished on every device. */
export function useDesktopEffects() {
  const desktop = useSyncExternalStore(subscribe, snapshot, () => false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!desktop) return;
    let idle: number | undefined;
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === 'function') {
        idle = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      } else {
        setReady(true);
      }
    }, 1500);
    return () => {
      window.clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
  }, [desktop]);
  return desktop && ready;
}
