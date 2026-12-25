'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from './hooks';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from './links';

const HELP = [
  'connect your systems, so nobody types the same data twice',
  'automate the work your team repeats every week',
  'build AI agents that actually finish the job',
];

/* Hand-drawn line icons, 24×24, drawn in currentColor. */
const ICON = {
  mail: (
    <>
      <path d="M3.5 6.5 C 3.4 5.6, 4 5, 5 5.1 L19 4.9 C 20 5, 20.6 5.6, 20.5 6.6 L20.3 17.6 C 20.3 18.5, 19.7 19.1, 18.8 19 L5.1 19.2 C 4.2 19.2, 3.6 18.6, 3.6 17.7 Z" />
      <path d="M4 6.4 L11.6 12.6 C 11.9 12.9, 12.3 12.9, 12.6 12.6 L20.1 6.2" />
    </>
  ),
  linkedin: (
    <>
      <path d="M4 7.2 C 4 6.2, 4.6 5.6, 5.6 5.6 L18.4 5.5 C 19.4 5.5, 20 6.1, 20 7.1 L20.1 17.3 C 20.1 18.3, 19.5 18.9, 18.5 18.9 L5.6 19 C 4.6 19 4 18.4, 4 17.4 Z" />
      <circle cx="9" cy="10.6" r="2" />
      <path d="M5.9 16.4 C 6.4 14.4, 7.6 13.6, 9 13.6 C 10.4 13.6, 11.6 14.4, 12.1 16.4" />
      <path d="M14.2 10.4 L17.6 10.3 M14.2 13.2 L17.2 13.1" />
    </>
  ),
  github: (
    <>
      <path d="M8.6 6.8 L3.6 12.1 L8.7 17.2" />
      <path d="M15.4 6.7 L20.4 12 L15.3 17.3" />
      <path d="M13.4 4.6 L10.7 19.4" />
    </>
  ),
  resume: (
    <>
      <path d="M6 3.6 L14.6 3.5 L18.6 7.6 L18.5 20.3 L6.1 20.4 Z" />
      <path d="M14.5 3.7 L14.6 7.7 L18.4 7.6" />
      <path d="M8.8 11.6 L15.6 11.5 M8.8 14.6 L15.2 14.5 M8.8 17.4 L12.8 17.4" />
    </>
  ),
  copy: (
    <>
      <path d="M8.5 8.4 L19.6 8.3 L19.7 20.2 L8.6 20.3 Z" />
      <path d="M15.4 8.3 L15.4 4 L4.4 4.1 L4.4 15.8 L8.5 15.8" />
    </>
  ),
};

function Icon({ children, size = 22, className = 'ic' }: { children: ReactNode; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const pill = 'soc inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#3F3C36] py-2.5 pr-3.5 pl-3 text-[15px] font-semibold text-paper';

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#3F3C36] py-1 pr-1 pl-3.5">
      <a href={`mailto:${EMAIL}`} className="soc inline-flex items-center gap-2 text-[15px] font-semibold text-paper">
        <Icon>{ICON.mail}</Icon>
        <span>{EMAIL}</span>
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-[7px] text-[13px] font-semibold text-ink transition-colors duration-200 ${copied ? 'bg-[#CFE8D6]' : 'bg-sun'}`}
      >
        <Icon size={16} className="">{ICON.copy}</Icon>
        <span aria-live="polite">{copied ? 'copied!' : 'copy'}</span>
      </button>
    </span>
  );
}

/** A little plant that grows and blooms once you reach the bottom of the page. */
function EndFlower() {
  const ref = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const grown = seen || reduced;
  return (
    <svg ref={ref} aria-hidden="true" width="54" height="70" viewBox="0 0 54 70" fill="none" className="flex-none">
      <path
        d="M27 70 C 27 56, 25 46, 27 34" stroke="#7FBF8E" strokeWidth="2.4" strokeLinecap="round" pathLength={1} strokeDasharray="1"
        style={grown ? (reduced ? undefined : { animation: 'stemUp 900ms ease-out both' }) : { strokeDashoffset: 1 }}
      />
      <path d="M27 54 C 17 52, 12 46, 11 40 C 20 41, 25 46, 27 54 Z" fill="#CFE8D6" stroke="#7FBF8E" strokeWidth="1.6" />
      <g
        style={{
          transformBox: 'fill-box', transformOrigin: '50% 70%',
          ...(reduced ? {} : seen ? { animation: 'bloom 700ms 800ms cubic-bezier(.3,1.5,.5,1) both' } : { transform: 'scale(0)' }),
        }}
      >
        <g fill="#FFB3C7">
          <circle cx="27" cy="16" r="8" />
          <circle cx="37" cy="24" r="8" />
          <circle cx="33" cy="35" r="8" />
          <circle cx="21" cy="35" r="8" />
          <circle cx="17" cy="24" r="8" />
        </g>
        <circle cx="27" cy="26" r="6" fill="#FFE45C" />
      </g>
    </svg>
  );
}

const ELSEWHERE = [
  { href: `mailto:${EMAIL}`, label: 'Email', icon: ICON.mail },
  { href: LINKEDIN_URL, label: 'LinkedIn', icon: ICON.linkedin, ext: true },
  { href: GITHUB_URL, label: 'GitHub', icon: ICON.github, ext: true },
  { href: RESUME_URL, label: 'Résumé', icon: ICON.resume, ext: true },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-8 py-24">
        <div className="flex flex-wrap items-end gap-x-14 gap-y-8">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-[18px]">
            <span className="-rotate-2 self-start font-hand text-[30px] font-bold text-sun">got something messy?</span>
            <h2 className="m-0 font-hand text-[clamp(52px,7.5vw,104px)] leading-[0.9] font-bold">let&apos;s untangle it together.</h2>
            <p className="m-0 max-w-[560px] text-lg leading-[1.6] text-[#E6E1D6]">
              Open to roles and projects in integrations, backend and AI. I usually reply within a day.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1.5">
              <a href={`mailto:${EMAIL}`} className="rounded-full bg-sun px-[30px] py-[18px] text-lg font-bold text-ink">
                Email me →
              </a>
              <a href={RESUME_URL} {...ext} className="soc inline-flex items-center gap-2 font-semibold text-paper">
                <Icon>{ICON.resume}</Icon>
                <span>Résumé (PDF) ↗</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <CopyEmail />
              <a href={LINKEDIN_URL} {...ext} className={pill}>
                <Icon>{ICON.linkedin}</Icon>
                <span>LinkedIn</span>
              </a>
              <a href={GITHUB_URL} {...ext} className={pill}>
                <Icon>{ICON.github}</Icon>
                <span>GitHub</span>
              </a>
            </div>
          </div>
          <div className="flex flex-[1_1_300px] flex-col gap-2.5 rounded-2xl border-[1.5px] border-[#3F3C36] p-[22px]">
            <h3 className="m-0 font-hand text-2xl font-bold text-sun">where i can help</h3>
            <ul className="flex flex-col gap-2.5">
              {HELP.map((h) => (
                <li key={h} className="flex items-baseline gap-2.5 text-base leading-[1.45]">
                  <svg aria-hidden="true" width="16" height="14" viewBox="0 0 16 14" className="flex-none">
                    <path d="M1 13 C 1 6, 6 1, 15 1 C 15 8, 10 13, 1 13 Z" fill="#CFE8D6" stroke="#2E8B57" strokeWidth="1.6" />
                  </svg>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <span className="pt-1.5 text-[13px] text-[#A8A296]">Trippl Champ for “Own it” · two spot awards at USEReady</span>
          </div>
        </div>
        <footer className="mt-[30px] flex flex-wrap items-end gap-3.5 border-t border-[#33312C] pt-10">
          <EndFlower />
          <p className="m-0 font-hand text-[22px] text-[#E6E1D6]">thanks for scrolling all the way down. you started with namaste, so: dhanyavaad.</p>
          <nav aria-label="Elsewhere" className="ml-auto flex gap-2">
            {ELSEWHERE.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.ext ? ext : {})}
                aria-label={l.label}
                title={l.label}
                className="soc inline-flex size-[42px] items-center justify-center rounded-full border-[1.5px] border-[#3F3C36] text-paper"
              >
                <Icon>{l.icon}</Icon>
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </section>
  );
}
