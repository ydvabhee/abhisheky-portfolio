'use client';

import { useEffect, useState } from 'react';

const LEAF = 'M1 13 C 1 6, 6 1, 15 1 C 15 8, 10 13, 1 13 Z';

/** A vine across the top of the window that grows as you scroll, with a leaf at its tip. */
export default function ScrollVine() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const pct = `${(progress * 100).toFixed(1)}%`;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1">
      <div className="h-1 rounded-r bg-gradient-to-r from-[#7E8F4E] to-[#2E8B57]" style={{ width: pct }} />
      <svg
        width="18" height="14" viewBox="0 0 16 14"
        className="absolute -top-0.5"
        style={{ left: `calc(${pct} - 9px)`, transform: `rotate(${(progress * 360).toFixed(0)}deg)`, opacity: progress > 0.01 ? 1 : 0 }}
      >
        <path d={LEAF} fill="#CFE8D6" stroke="#2E8B57" strokeWidth="1.6" />
      </svg>
    </div>
  );
}
