'use client';

import { useCallback, useEffect, useState, useSyncExternalStore, type RefObject } from 'react';

/** Live result of a CSS media query (false during server render). */
export function useMediaQuery(query: string) {
  // Stable subscribe, so the 60ms animation re-renders don't resubscribe.
  const subscribe = useCallback((cb: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener('change', cb);
    return () => mq.removeEventListener('change', cb);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/** True while the element is (nearly) on screen. */
export function useInView(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '120px' });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

/**
 * A frame counter (one frame per `ms`; the design runs at 60ms) that only
 * advances while `ref` is on screen and motion is allowed.
 */
export function useFrames(ref: RefObject<Element | null>, ms = 60) {
  const reduced = useReducedMotion();
  const inView = useInView(ref);
  const [f, setF] = useState(0);
  useEffect(() => {
    if (reduced || !inView) return;
    const id = setInterval(() => setF((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [reduced, inView, ms]);
  return { f, reduced };
}
