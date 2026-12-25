'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RESUME_URL } from './links';

const LEAF = 'M0 0 C 3 -4, 8 -4, 11 0 C 8 4, 3 4, 0 0 Z';

/** The "YA" monogram: an A-frame trellis with leaves and a little flower. */
export function Logo({ size = 46 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 96 96" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke="#5B3A29">
        <path d="M19 73 L55 27 L80 73" strokeWidth="4.4" />
        <path d="M22 30 L43.3 42" strokeWidth="2.8" />
        <path d="M48.5 51 L78 73" strokeWidth="2.8" />
      </g>
      <g fill="#3E9C63">
        <path d={LEAF} transform="translate(29 34) rotate(-110)" />
        <path d={LEAF} transform="translate(35 37.5) rotate(70)" />
        <path d={LEAF} transform="translate(60 60) rotate(-100)" />
        <path d={LEAF} transform="translate(68 65.5) rotate(80)" />
      </g>
      <g fill="#E86A92">
        <circle cx="55" cy="19.5" r="2.7" />
        <circle cx="59.3" cy="22.6" r="2.7" />
        <circle cx="57.6" cy="27.4" r="2.7" />
        <circle cx="52.4" cy="27.4" r="2.7" />
        <circle cx="50.7" cy="22.6" r="2.7" />
      </g>
      <circle cx="55" cy="24" r="2.1" fill="#F5C542" />
    </svg>
  );
}

const LINKS = [
  { href: '/#work', label: "Where I've worked", hand: "where I've worked" },
  { href: '/#how', label: 'How I work', hand: 'how I work' },
  { href: '/#quests', label: 'Side quests', hand: 'side quests' },
  { href: '/#about', label: 'About', hand: 'about' },
];

/** A seedling with a flower on top: the menu button's icon. */
function Sprout() {
  return (
    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 28 C 14 20, 16 12, 15 5" stroke="#5B3A29" strokeWidth="2.2" />
      <path d="M15 20 C 10 20, 6 17, 5 13 C 10 13, 14 16, 15 20 Z" fill="#CFE8D6" stroke="#2E8B57" strokeWidth="1.6" />
      <path d="M15 14 C 20 14, 24 11, 25 7 C 20 7, 16 10, 15 14 Z" fill="#CFE8D6" stroke="#2E8B57" strokeWidth="1.6" />
      <circle cx="15" cy="4.5" r="3" fill="#E86A92" />
      <circle cx="15" cy="4.5" r="1.3" fill="#F5C542" />
    </svg>
  );
}

/** Narrow screens: a drawer where each link buds off a vine. */
function MenuDrawer({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    el?.querySelector<HTMLElement>('button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Keep Tab inside the drawer while it's open.
      if (e.key !== 'Tab' || !el) return;
      const items = el.querySelectorAll<HTMLElement>('a, button');
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <>
      <div onClick={onClose} aria-hidden="true" className="anim fixed inset-0 z-[60] animate-[fadeIn_200ms_both] bg-[rgba(27,27,27,0.35)]" />
      <aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="anim fixed inset-y-0 right-0 z-[61] flex w-[min(84vw,340px)] animate-[drawerIn_320ms_both_cubic-bezier(.2,.8,.2,1)] flex-col gap-2 overflow-y-auto border-l-2 border-ink bg-paper px-[22px] pt-5 pb-7"
      >
        <div className="flex items-center justify-between">
          <span className="font-hand text-xl text-muted">where to?</span>
          <button type="button" onClick={onClose} aria-label="Close menu" className="size-11 cursor-pointer rounded-full border-2 border-ink text-[22px] leading-none">
            ×
          </button>
        </div>
        <nav aria-label="Main" className="relative flex flex-col pt-2.5 pl-[22px]">
          <svg aria-hidden="true" viewBox="0 0 20 300" preserveAspectRatio="none" className="absolute top-0 left-1.5 h-full w-5" fill="none">
            <path d="M10 0 C 4 60, 16 120, 10 180 C 6 230, 14 270, 10 300" stroke="#5B3A29" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          {LINKS.map((l, i) => (
            <a key={l.href} href={l.href} onClick={onClose} className="relative flex items-center gap-3 py-3 pl-1.5 font-hand text-[32px] leading-none font-bold hover:text-sky">
              <svg
                aria-hidden="true" width="34" height="22" viewBox="-2 -11 36 22"
                className="anim flex-none origin-left"
                style={{ animation: `budIn 420ms ${160 + i * 110}ms both cubic-bezier(.2,1.4,.4,1)` }}
              >
                <path d="M-2 0 L8 0" stroke="#5B3A29" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M0 0 C 4 -7, 13 -7, 17 0 C 13 7, 4 7, 0 0 Z" transform="translate(8 0)" fill="#CFE8D6" stroke="#2E8B57" strokeWidth="1.6" />
              </svg>
              <span>{l.hand}</span>
            </a>
          ))}
        </nav>
        <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40" className="anim mt-1 ml-3.5 animate-[budIn_500ms_640ms_both_cubic-bezier(.2,1.4,.4,1)]">
          <g fill="#E86A92">
            <circle cx="20" cy="11" r="6" />
            <circle cx="29" cy="18" r="6" />
            <circle cx="25" cy="28" r="6" />
            <circle cx="15" cy="28" r="6" />
            <circle cx="11" cy="18" r="6" />
          </g>
          <circle cx="20" cy="20" r="4.5" fill="#F5C542" />
        </svg>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="mt-auto self-start rounded-full bg-ink px-[22px] py-[13px] font-semibold text-paper">
          Résumé ↗
        </a>
      </aside>
    </>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    menuBtn.current?.focus();
  }, []);

  return (
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-[clamp(1rem,4vw,2rem)] py-[22px]">
      <a href="/#top" className="flex items-center gap-2.5 hover:text-sky">
        <Logo />
        <span className="font-hand text-[clamp(19px,5vw,24px)] font-bold whitespace-nowrap">abhishek k. yadav</span>
      </a>
      <nav aria-label="Main" className="hidden flex-wrap items-center gap-[26px] text-[15px] font-medium min-[880px]:flex">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="py-2.5 hover:text-sky">
            {l.label}
          </a>
        ))}
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-[18px] py-[11px] text-paper">
          Résumé ↗
        </a>
      </nav>
      <button
        ref={menuBtn}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-ink bg-paper py-2 pr-3.5 pl-2.5 min-[880px]:hidden"
      >
        <Sprout />
        <span className="font-hand text-[22px] leading-none font-bold">menu</span>
      </button>
      {open && <MenuDrawer onClose={close} />}
    </header>
  );
}
