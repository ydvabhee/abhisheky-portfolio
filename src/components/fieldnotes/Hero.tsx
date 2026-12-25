'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { clamp } from './draw';
import { useInView, useReducedMotion } from './hooks';
import { EMAIL } from './links';

const STATS = [
  { big: '+20%', small: 'calls end in a booking' },
  { big: '10,000+', small: 'bank reports a month, automated' },
  { big: '3 awards', small: 'at USEReady and Trippl' },
];

const KALAM = 'var(--font-kalam), cursive';
/** `est` is a fallback width (in SVG units) until the real word can be measured. */
const GREET = [
  { w: 'नमस्ते', say: 'namaste', mean: 'hello in hindi', est: 330 },
  { w: 'hello', say: 'hello', mean: 'the one you already know', est: 270 },
  { w: 'こんにちは', say: 'konnichiwa', mean: 'hello in japanese', est: 470, font: `var(--font-klee), ${KALAM}`, size: 92 },
  { w: 'hola', say: 'hola', mean: 'hello in spanish', est: 225 },
  { w: '你好', say: 'nǐ hǎo', mean: 'hello in chinese', est: 240, font: `var(--font-zcool), ${KALAM}` },
  { w: 'bonjour', say: 'bonjour', mean: 'hello in french', est: 400 },
  { w: 'xin chào', say: 'xin chào', mean: 'hello in vietnamese', est: 430 },
  { w: 'hallo', say: 'hallo', mean: 'hello in german', est: 270 },
  { w: 'สวัสดี', say: 'sawasdee', mean: 'hello in thai', est: 300, font: `var(--font-mali), ${KALAM}`, size: 112 },
  { w: 'hoi', say: 'hoi', mean: 'hello in dutch', est: 165 },
  { w: 'ನಮಸ್ಕಾರ', say: 'namaskara', mean: 'hello in kannada, the language of Bengaluru', est: 400, font: `var(--font-baloo), ${KALAM}`, size: 104 },
  { w: 'kia ora', say: 'kia ora', mean: 'hello in te reo māori', est: 360 },
  { w: 'ciao', say: 'ciao', mean: 'hello in italian', est: 220 },
];

/** A day in five clicks: what he's holding, the time, and where the sun (or moon) is. */
const DAY = [
  { time: '7:30 am', caption: 'first chai of the day', d: 'M206 236 L238 236 L234 268 L210 268 Z M238 244 C 248 244, 248 258, 236 258 M214 226 C 210 218, 218 214, 214 206 M226 226 C 222 218, 230 214, 226 206', sx: 34, sy: 112, sun: '#F5C542', sky: '#FFF4D9' },
  { time: '9:00 am', caption: 'standup with the team in new zealand', d: 'M184 270 L252 270 M190 270 L196 230 L244 230 L248 270', sx: 62, sy: 62, sun: '#F5C542', sky: '#FFF8E6', kia: true },
  { time: '2:00 pm', caption: 'chasing a bug through the logs', d: 'M204 226 C 204 214, 228 214, 228 226 C 228 238, 204 238, 204 226 Z M225 236 L246 262 M210 222 L222 222 M210 229 L218 229', sx: 204, sy: 44, sun: '#F5C542', sky: '#FFF8E6' },
  { time: '7:00 pm', caption: 'badminton o’clock', d: 'M200 214 C 200 194, 228 194, 228 214 C 228 234, 200 234, 200 214 Z M214 234 L214 272 M240 196 L246 190 M236 192 L244 200', sx: 228, sy: 108, sun: '#F08A4B', sky: '#FCE6D6' },
  { time: '10:30 pm', caption: 'watering the plants, then sleep', d: 'M204 236 L244 236 L240 268 L208 268 Z M244 242 L258 226', sx: 52, sy: 50, sun: '#FFF6C9', sky: '#E6E4F3', night: true },
];

/**
 * A hand-written hello that writes itself, then changes language every ~3.6s.
 * Hover, focus or tap it to see how to say it and what it means; it holds
 * still while you read.
 */
function Greeting() {
  const ref = useRef<HTMLDivElement>(null);
  const texts = useRef<(SVGTextElement | null)[]>([]);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [tip, setTip] = useState(false);
  const [t, setT] = useState(0);
  const [widths, setWidths] = useState<number[] | null>(null);

  useEffect(() => {
    if (reduced || !inView) return;
    const id = setInterval(() => {
      // While the tooltip is open, hold on the fully written word.
      setT((x) => (tip && x % 60 >= 40 && x % 60 <= 52 ? x : x + 1));
    }, 60);
    return () => clearInterval(id);
  }, [reduced, inView, tip]);

  // Measure each word once its font is in, so the underline and tooltip fit it.
  useEffect(() => {
    const measure = () =>
      setWidths(GREET.map((g, i) => {
        const w = texts.current[i]?.getComputedTextLength() ?? 0;
        return w > 20 ? w : g.est;
      }));
    const t1 = setTimeout(measure, 300), t2 = setTimeout(measure, 2500);
    document.fonts?.ready.then(measure);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const gi = reduced ? 0 : Math.floor(t / 60) % GREET.length;
  const gf = reduced ? 40 : t % 60;
  let draw = clamp(gf / 24, 0, 1);
  let fill = clamp((gf - 24) / 6, 0, 1);
  if (gf > 52) draw = fill = clamp((60 - gf) / 8, 0, 1);
  const g = GREET[gi];
  const gw = widths?.[gi] ?? g.est;
  const end = 8 + Math.min(gw, 548);
  const underline = `M8 150 C ${(8 + gw * 0.27).toFixed(0)} 140, ${(8 + gw * 0.68).toFixed(0)} 156, ${end.toFixed(0)} 144`;

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={`${g.w}, that is ${g.say}, ${g.mean}`}
      onPointerEnter={() => setTip(true)}
      onPointerLeave={() => setTip(false)}
      onFocus={() => setTip(true)}
      onBlur={() => setTip(false)}
      onClick={() => setTip((x) => !x)}
      className="relative w-[min(100%,420px)] cursor-help self-start outline-offset-4"
    >
      <svg aria-hidden="true" viewBox="0 0 560 170" className="block h-auto w-full overflow-visible">
        {GREET.map((w, i) => (
          <text
            key={w.w}
            ref={(el) => { texts.current[i] = el; }}
            x="4" y="124" fontWeight="700" fontSize={w.size ?? 118}
            fill="#C2410C" opacity={i === gi ? 1 : 0} fillOpacity={fill.toFixed(2)}
            stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round"
            strokeDasharray="2400" strokeDashoffset={(2400 * (1 - draw)).toFixed(0)}
            style={{ fontFamily: w.font ?? KALAM }}
          >
            {w.w}
          </text>
        ))}
        <path d={underline} fill="none" stroke="#C2410C" strokeWidth="2.6" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={(1 - fill).toFixed(2)} />
      </svg>
      {tip && (
        <span
          role="tooltip"
          className="anim pointer-events-none absolute -top-[34px] z-[5] animate-[tipIn_180ms_both] rounded-[10px] bg-ink px-3 pt-[7px] pb-2 font-hand text-xl leading-[1.1] whitespace-nowrap text-paper"
          style={{ left: `${clamp((gw / 560) * 100 * 0.55, 6, 60).toFixed(1)}%`, transform: 'rotate(-2deg)' }}
        >
          <b className="text-sun">{g.say}</b> · {g.mean}
          <span className="absolute -bottom-[7px] left-3.5 size-3.5 rotate-45 bg-ink" />
        </span>
      )}
    </div>
  );
}

function useBlink() {
  const reduced = useReducedMotion();
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    if (reduced) return;
    let t: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setBlink(true);
      t = setTimeout(() => setBlink(false), 140);
    }, 3600);
    return () => {
      clearInterval(id);
      clearTimeout(t);
    };
  }, [reduced]);
  return blink;
}

/** Line portrait whose eyes follow the cursor. Click to move through his day. */
function Avatar({ look }: { look: { x: number; y: number } }) {
  const [di, setDi] = useState(0);
  const blink = useBlink();
  const d = DAY[di], next = DAY[(di + 1) % DAY.length];
  const dx = look.x * 5, dy = look.y * 4;
  return (
    <figure className="relative m-0 flex flex-[1_1_320px] flex-col items-center gap-1.5">
      <span aria-hidden="true" className="absolute top-0 -left-2.5 -rotate-6 font-hand text-[22px] text-muted">
        click me, follow my day ↘
      </span>
      <button
        type="button"
        onClick={() => setDi((i) => (i + 1) % DAY.length)}
        aria-label={`${d.time}, ${d.caption}. Click to skip to ${next.time}`}
        className="w-full max-w-[340px] cursor-pointer"
      >
        <svg aria-hidden="true" viewBox="0 0 260 290" className="block h-auto w-full" fill="none" stroke="#1B1B1B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="130" cy="150" r="124" fill={d.sky} stroke="none" className="transition-[fill] duration-[600ms]" />
          <path d="M18 150 C 30 30, 230 30, 242 150" stroke="#8A857A" strokeWidth="1.4" strokeDasharray="3 6" />
          <g className="transition-transform duration-700 ease-[cubic-bezier(.3,.8,.3,1)] motion-reduce:transition-none" style={{ transform: `translate(${d.sx}px, ${d.sy}px)` }}>
            <circle cx="0" cy="0" r="13" fill={d.sun} strokeWidth="1.8" />
            <path d="M0 -20 L0 -25 M0 20 L0 25 M-20 0 L-25 0 M20 0 L25 0 M-14 -14 L-18 -18 M14 14 L18 18 M-14 14 L-18 18 M14 -14 L18 -18" strokeWidth="1.8" opacity={d.night ? 0 : 1} />
            {/* the moon is the sun with a bite taken out of it */}
            <circle cx="6" cy="-5" r="11" fill={d.sky} stroke="none" opacity={d.night ? 1 : 0} />
          </g>
          <g opacity={d.kia ? 1 : 0}>
            <path d="M170 18 L250 18 L250 50 L196 50 L186 60 L186 50 L170 50 Z" fill="#FFFFFF" strokeWidth="1.8" />
            <text x="210" y="41" textAnchor="middle" fontWeight="700" fontSize="21" fill="#1B1B1B" stroke="none" style={{ fontFamily: 'var(--font-gaegu), cursive' }}>
              kia ora!
            </text>
          </g>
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
          <path d={d.d} stroke="#2D5BD7" fill="#FFFFFF" />
        </svg>
      </button>
      <figcaption className="flex flex-col items-center gap-1.5 text-center">
        <span className="font-hand text-2xl leading-[1.15]" aria-live="polite">
          <b className="text-clay">{d.time}</b> · {d.caption}
        </span>
        <span aria-hidden="true" className="flex gap-1.5">
          {DAY.map((x, i) => (
            <span key={x.time} className={`size-2 rounded-full border-[1.5px] border-ink ${i === di ? 'bg-ink' : ''}`} />
          ))}
        </span>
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
        <h1 className="m-0 font-hand text-[clamp(46px,7.5vw,96px)] leading-[0.95] font-bold">i&apos;m abhishek.</h1>
        <p className="m-0 text-base font-semibold tracking-[0.01em] text-body">
          Software engineer · integrations, backend &amp; AI · Bengaluru, working with teams in New Zealand
        </p>
        <p className="m-0 mt-2.5 font-hand text-[clamp(30px,3.4vw,42px)] leading-[1.05] font-bold">i like the messy parts.</p>
        <p className="m-0 max-w-[580px] text-[19px] leading-[1.6]">
          Systems that won&apos;t talk to each other. Work nobody has automated yet. AI that almost works. I dig in and leave them working,{' '}
          <span className="bg-sun px-1">always with good people around me</span>.
        </p>
        <div className="flex flex-wrap items-center gap-x-[22px] gap-y-2.5 pt-2">
          <a href="#work" className="rounded-full bg-ink px-7 py-[17px] text-[17px] font-semibold text-paper">
            See what I&apos;ve fixed ↓
          </a>
          <a href={`mailto:${EMAIL}`} className="py-2 font-semibold underline underline-offset-4 hover:text-clay">
            or just say hello
          </a>
        </div>
        <ul className="mt-3.5 flex max-w-[600px] flex-wrap border-t-2 border-dashed border-[#CFC8B8] pt-4">
          {STATS.map((s) => (
            <li key={s.big} className="flex flex-[1_1_150px] flex-col gap-0.5 pr-4 last:pr-0">
              <span className="font-hand text-[34px] leading-none font-bold">{s.big}</span>
              <span className="text-[13.5px] text-muted">{s.small}</span>
            </li>
          ))}
        </ul>
      </div>
      <Avatar look={look} />
    </section>
  );
}
