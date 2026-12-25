'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { clamp } from './draw';
import { useFrames } from './hooks';

const STATS = ['+20% calls end in a booking', '10,000+ bank reports a month', '2 spot awards at USEReady', 'ownership shout-out at Trippl'];

const HELP = [
  'connect your systems, so nobody types the same data twice',
  'automate the manual work your team repeats every week',
  'build AI agents that actually finish the job',
];

const GREET = [
  { w: 'नमस्ते', l: 'namaste, hello in hindi' }, { w: 'hello', l: 'in english' }, { w: 'hola', l: 'in spanish' },
  { w: 'bonjour', l: 'in french' }, { w: 'hallo', l: 'in german' }, { w: 'hoi', l: 'in dutch' },
  { w: 'kia ora', l: 'in te reo māori' }, { w: 'ciao', l: 'in italian' },
];

const PROPS = [
  { d: 'M206 236 L238 236 L234 268 L210 268 Z M238 244 C 248 244, 248 258, 236 258 M214 226 C 210 218, 218 214, 214 206 M226 226 C 222 218, 230 214, 226 206', caption: 'on my third chai' },
  { d: 'M184 270 L252 270 M190 270 L196 230 L244 230 L248 270', caption: 'shipping something' },
  { d: 'M200 214 C 200 194, 228 194, 228 214 C 228 234, 200 234, 200 214 Z M214 234 L214 272 M240 196 L246 190 M236 192 L244 200', caption: 'badminton o’clock' },
  { d: 'M204 236 L244 236 L240 268 L208 268 Z M244 242 L258 226', caption: 'on garden duty' },
];

/** A hand-written hello that writes itself, then changes language every ~3.6s. */
function Greeting() {
  const ref = useRef<SVGSVGElement>(null);
  const { f, reduced } = useFrames(ref);
  const gi = reduced ? 0 : Math.floor(f / 60) % GREET.length;
  const gf = reduced ? 40 : f % 60;
  let draw = clamp(gf / 24, 0, 1);
  let fill = clamp((gf - 24) / 6, 0, 1);
  if (gf > 52) draw = fill = clamp((60 - gf) / 8, 0, 1);
  const g = GREET[gi];
  return (
    <div className="flex flex-col">
      <svg
        ref={ref}
        role="img"
        aria-label="A hand-drawn greeting that changes language: namaste, hello, hola, bonjour, hallo, hoi, kia ora, ciao"
        viewBox="0 0 560 170" className="h-auto w-[min(100%,420px)] overflow-visible"
      >
        <text
          x="4" y="124" fontWeight="700" fontSize="118" fill="#C2410C" fillOpacity={fill.toFixed(2)}
          stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray="2400" strokeDashoffset={(2400 * (1 - draw)).toFixed(0)}
          style={{ fontFamily: 'var(--font-kalam), cursive' }}
        >
          {g.w}
        </text>
        <path d="M8 150 C 120 140, 300 156, 440 144" fill="none" stroke="#C2410C" strokeWidth="2.6" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={(1 - fill).toFixed(2)} />
      </svg>
      <span aria-hidden="true" className="-mt-1 font-hand text-xl text-muted">({g.l})</span>
    </div>
  );
}

function useBlink() {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setBlink(true);
      t = setTimeout(() => setBlink(false), 140);
    }, 3600);
    return () => {
      clearInterval(id);
      clearTimeout(t);
    };
  }, []);
  return blink;
}

/** Line portrait whose eyes follow the cursor; click to change what he's holding. */
function Avatar({ look }: { look: { x: number; y: number } }) {
  const [propIdx, setPropIdx] = useState(0);
  const blink = useBlink();
  const prop = PROPS[propIdx];
  const dx = look.x * 5, dy = look.y * 4;
  return (
    <figure className="relative m-0 flex flex-[1_1_320px] flex-col items-center gap-1.5">
      <span aria-hidden="true" className="absolute top-0 -left-2.5 -rotate-6 font-hand text-[22px] text-muted">
        click me, i do things ↘
      </span>
      <button type="button" onClick={() => setPropIdx((i) => (i + 1) % PROPS.length)} aria-label="Change what Abhishek is up to" className="w-full max-w-[340px] cursor-pointer">
        <svg aria-hidden="true" viewBox="0 0 260 290" className="block h-auto w-full" fill="none" stroke="#1B1B1B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M70 120 C 66 70, 100 40, 135 42 C 175 44, 200 74, 196 122" />
          <path d="M74 96 C 90 64, 130 58, 150 70 C 166 60, 190 72, 194 98" fill="#1B1B1B" />
          <path d="M72 124 C 70 180, 96 214, 134 216 C 170 216, 196 184, 196 126" fill="#FFFDF8" />
          <circle cx="110" cy="132" r="16" fill="#FFFFFF" />
          <circle cx="160" cy="132" r="16" fill="#FFFFFF" />
          <path d="M126 130 L 144 130" />
          <circle cx={(110 + dx).toFixed(1)} cy={(133 + dy).toFixed(1)} r="4" fill="#1B1B1B" opacity={blink ? 0 : 1} />
          <circle cx={(160 + dx).toFixed(1)} cy={(133 + dy).toFixed(1)} r="4" fill="#1B1B1B" opacity={blink ? 0 : 1} />
          <path d="M104 133 L116 133 M154 133 L166 133" opacity={blink ? 1 : 0} />
          <path d="M132 150 C 128 162, 130 168, 138 168" />
          <path d="M116 184 C 126 196, 146 196, 156 184" />
          <path d="M112 214 C 112 232, 100 240, 70 252 C 50 260, 40 270, 36 290" />
          <path d="M158 214 C 158 232, 170 240, 200 252 C 220 260, 230 270, 234 290" />
          <path d={prop.d} stroke="#2D5BD7" fill="#FFFFFF" />
        </svg>
      </button>
      <figcaption className="font-hand text-2xl" aria-live="polite">
        currently: {prop.caption}
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  const [look, setLook] = useState({ x: 0, y: 0 });
  const onLook = (ev: PointerEvent<HTMLElement>) => {
    const r = ev.currentTarget.getBoundingClientRect();
    const fx = (ev.clientX - r.left) / r.width, fy = (ev.clientY - r.top) / r.height;
    setLook({ x: clamp((fx - 0.8) * 3, -1, 1), y: clamp((fy - 0.45) * 3, -1, 1) });
  };

  return (
    <section id="top" onPointerMove={onLook} className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-10 px-8 pt-8 pb-[72px]">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5">
        <Greeting />
        <h1 className="m-0 font-hand text-[clamp(56px,7.5vw,96px)] leading-[0.95] font-bold">i&apos;m abhishek.</h1>
        <p className="m-0 text-base font-semibold tracking-[0.01em] text-body">
          Software engineer · integrations, backend &amp; AI · based in Bengaluru, working with teams in New Zealand
        </p>
        <p className="m-0 max-w-[580px] text-[19px] leading-[1.6]">
          I like the messy parts. Systems that won&apos;t talk to each other, releases that won&apos;t ship, work nobody has automated yet. I dig in and leave them working,{' '}
          <span className="bg-sun px-1">always with good people around me</span>. Five years, four teams.
        </p>
        <div className="flex flex-col gap-2 py-1">
          <h2 className="m-0 font-hand text-2xl font-bold">i can help you</h2>
          <ul className="flex flex-col gap-2">
            {HELP.map((h) => (
              <li key={h} className="flex items-baseline gap-2.5 text-[17px] leading-[1.45]">
                <svg aria-hidden="true" width="16" height="14" viewBox="0 0 16 14" className="flex-none">
                  <path d="M1 13 C 1 6, 6 1, 15 1 C 15 8, 10 13, 1 13 Z" fill="#CFE8D6" stroke="#2E8B57" strokeWidth="1.6" />
                </svg>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-3 pt-1.5">
          <a href="#work" className="rounded-full bg-ink px-6 py-4 font-semibold text-paper">
            Walk through my work ↓
          </a>
          <a href="#contact" className="rounded-full border-2 border-ink px-[22px] py-3.5 font-semibold hover:text-sky">
            Let&apos;s work together
          </a>
        </div>
        <ul className="flex flex-wrap gap-2.5 pt-2">
          {STATS.map((s) => (
            <li key={s} className="rounded-lg border-[1.5px] border-dashed border-line px-3 py-2 text-sm">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <Avatar look={look} />
    </section>
  );
}
