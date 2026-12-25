'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { COMPANIES, computeScene, STEP } from './stories';
import { useInView, useMediaQuery, useReducedMotion } from './hooks';
import { EMAIL } from './links';

const TAG_COLOR: Record<string, string> = { 'the result': '#1F7A4D', 'the problem': '#C2410C' };

function Scene({ scene }: { scene: ReturnType<typeof computeScene> }) {
  return (
    <div className="@container relative overflow-hidden">
      <svg role="img" aria-label={scene.company.aria} viewBox={scene.viewBox} className="block h-auto w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 420 L20 40 L1080 40 L1080 420" stroke="#1B1B1B" strokeWidth="2.2" />
        <path d="M10 420 C 300 416, 800 424, 1090 419" stroke="#1B1B1B" strokeWidth="2.2" />
        {scene.rooms.map((r, i) => (
          <g key={i}>
            {r.wall && <path d={r.wall} stroke="#1B1B1B" strokeWidth="2.2" />}
            {r.win && <path d={r.win} fill={r.winFill} stroke="#1B1B1B" strokeWidth="2" />}
            {r.winDeco && <path d={r.winDeco} fill={r.decoFill} stroke="#1B1B1B" strokeWidth="1.6" />}
          </g>
        ))}
        {scene.props.map((pr, i) => (
          <path key={i} d={pr.d} fill={pr.fill} stroke={pr.s} strokeWidth={pr.sw} strokeDasharray={pr.dash} />
        ))}
        {scene.people.map((p) => (
          <g key={p.key} transform={p.tf} opacity={p.op} stroke="#1B1B1B" strokeWidth="2.2">
            {p.chair && <path d={p.chair} stroke="#8A857A" />}
            <path d={p.legs} />
            <g transform={p.up}>
              {p.hairBack && <path d={p.hairBack} fill="#1B1B1B" />}
              <path d={p.torso} fill={p.shirt} />
              <path d={p.arm} />
              <circle cx={p.hand.x} cy={p.hand.y} r="4.5" fill="#FFFFFF" />
              <circle cx="0" cy="-150" r="17" fill="#FFFFFF" />
              <path d={p.hair} fill="#1B1B1B" />
              <circle cx="-5" cy="-150" r="1.9" fill="#1B1B1B" stroke="none" />
              <circle cx="5" cy="-150" r="1.9" fill="#1B1B1B" stroke="none" />
              {p.glasses && (
                <g strokeWidth="1.6">
                  <circle cx="-5" cy="-150" r="5.5" />
                  <circle cx="5" cy="-150" r="5.5" />
                </g>
              )}
              {p.headset && <path d={p.headset} stroke="#2D5BD7" />}
              <path d={p.mouth} />
            </g>
          </g>
        ))}
        {scene.movers.map((mv, i) => (
          <g key={i} transform={mv.tf}>
            <path d={mv.d} fill={mv.fill} stroke="#1B1B1B" strokeWidth="2" />
            {mv.d2 && <path d={mv.d2} fill={mv.fill2} stroke="#1B1B1B" strokeWidth="1.6" />}
          </g>
        ))}
        {scene.dims.map((dm, i) => (
          <rect key={i} x={dm.x} y="42" width={dm.w} height="377" fill="#FFFDF8" opacity="0.62" />
        ))}
      </svg>

      {scene.cards.map((cd) => (
        <div
          key={cd.title}
          className="absolute box-border rounded-[0.8em] border-2 border-ink bg-white px-[0.8em] py-[0.5em] shadow-[0.35em_0.35em_0_#1B1B1B]"
          style={{ left: `${cd.l}%`, top: `${cd.t}%`, width: `${cd.wp}%`, fontSize: `${scene.cardFs}cqw` }}
        >
          <div className="mb-[0.25em] flex justify-between gap-[0.8em] border-b-[1.5px] border-dashed border-line pb-[0.25em] font-semibold">
            <span>{cd.title}</span>
            <span className="font-hand font-bold text-leaf">{cd.stamp}</span>
          </div>
          {cd.rows.map((rw) => (
            <div key={rw.k + rw.v} className="flex justify-between gap-[0.8em] leading-[1.4]">
              <span className="text-muted">{rw.k}</span>
              <span className="font-semibold" style={{ color: rw.c }}>{rw.v}</span>
            </div>
          ))}
        </div>
      ))}

      {scene.signs.map((sg) => (
        <span
          key={sg.text}
          aria-hidden="true"
          className="absolute -translate-x-1/2 -translate-y-1/2 font-hand font-bold whitespace-nowrap text-muted"
          style={{ left: `${sg.l}%`, top: `${sg.t}%`, fontSize: `${sg.fs}cqw` }}
        >
          {sg.text}
        </span>
      ))}

      {scene.bubbles.map((b) => (
        <div
          key={b.say}
          aria-hidden="true"
          className="absolute box-border rounded-[0.65em] border-2 border-ink px-[0.5em] py-[0.25em] text-center font-hand leading-[1.15] font-bold"
          style={{ left: `${b.l}%`, top: `${b.t}%`, width: `${b.wp}%`, background: b.fill, color: b.ink, fontSize: `${scene.bubbleFs}cqw` }}
        >
          {b.say}
          <span
            aria-hidden="true"
            className="absolute -bottom-[0.38em] -ml-[0.3em] size-[0.6em] rotate-45 border-r-2 border-b-2 border-ink"
            style={{ left: `${b.tailL}%`, background: b.fill }}
          />
        </div>
      ))}
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const narrow = useMediaQuery('(max-width: 759px)');
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const playing = userPlaying ?? !reduced;
  // f drives idle motion (arms, mouths); sf is the story clock and only runs while playing.
  const [clock, setClock] = useState({ co: 0, f: 0, sf: 0 });

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setClock((c) => ({ ...c, f: c.f + 1, sf: playing ? c.sf + 1 : c.sf })), 60);
    return () => clearInterval(id);
  }, [inView, reduced, playing]);

  // When paused at the very start of a step, show that step finished so every line and card is visible.
  const shownSf = !playing && clock.sf % STEP === 0 ? clock.sf + STEP - 1 : clock.sf;
  const scene = computeScene(clock.co, shownSf, clock.f, narrow);
  const c = scene.company;

  const pick = (i: number) => setClock((s) => ({ ...s, co: i, sf: 0 }));
  const onTabKey = (ev: KeyboardEvent<HTMLDivElement>) => {
    const d = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    ev.preventDefault();
    const next = (clock.co + d + COMPANIES.length) % COMPANIES.length;
    pick(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section ref={ref} id="work" className="mx-auto flex max-w-[1200px] flex-col gap-[18px] px-8 pt-10 pb-[88px]">
      <svg aria-hidden="true" viewBox="0 0 1200 20" className="h-5 w-full" fill="none">
        <path d="M4 12 C 200 6, 420 16, 620 10 C 820 4, 1000 14, 1196 9" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 pt-6">
        <h2 className="section-title">
          where i&apos;ve worked,
          <br />
          and who with.
        </h2>
        <p className="m-0 max-w-[360px] font-hand text-2xl text-muted">every team had something that worked on paper, but broke in real life. here&apos;s what i fixed. nutshell first, then the scene plays it out ↓</p>
      </div>

      <div role="tablist" aria-label="Companies" onKeyDown={onTabKey} className="flex flex-wrap gap-x-[30px] gap-y-1.5 pt-2">
        {COMPANIES.map((x, i) => {
          const on = i === clock.co;
          return (
            <button
              key={x.name}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${x.name}`}
              aria-selected={on}
              aria-controls="work-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              className={`flex min-h-12 cursor-pointer flex-col items-start gap-0.5 border-b-[3px] px-0.5 py-1.5 ${on ? 'border-clay' : 'border-transparent opacity-60 hover:opacity-90'}`}
            >
              <span className="font-hand text-[30px] leading-none font-bold">{x.name}</span>
              <span className="text-[13px] text-muted">{x.years}</span>
              <span className="text-[13px] font-semibold text-leaf">{x.result}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id="work-panel" aria-labelledby={`tab-${c.name}`} className="flex flex-col gap-[18px]">
        <p className="m-0 max-w-[860px] text-lg leading-[1.6]">
          <span className="mr-2 bg-sun pr-2 pl-1.5 font-hand text-[22px] font-bold whitespace-nowrap">
            <svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20" className="mr-[5px] inline align-[-3px]">
              <path d="M3 8 C 3 15, 6 19, 9 19 C 12 19, 15 15, 15 8 Z" fill="#C98B5B" stroke="#1B1B1B" strokeWidth="1.5" />
              <path d="M1.5 8 C 1.5 4, 5 2.5, 9 2.5 C 13 2.5, 16.5 4, 16.5 8 Z" fill="#8B6B4A" stroke="#1B1B1B" strokeWidth="1.5" />
              <path d="M9 2.5 L10 0.5" stroke="#1B1B1B" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            in a nutshell
          </span>
          {c.summary}
        </p>
        <Scene scene={scene} />

        <div className="flex flex-wrap items-start gap-x-7 gap-y-4">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-2.5">
            <div className="flex items-center gap-2">
              {c.steps.map((_, i) => {
                const on = i === scene.st;
                return (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to part ${i + 1} of the story`}
                    aria-current={on ? 'step' : undefined}
                    onClick={() => setClock((s) => ({ ...s, sf: i * STEP }))}
                    className={`size-10 cursor-pointer rounded-full border-2 border-ink font-hand text-xl font-bold ${on ? 'bg-ink text-paper' : 'bg-transparent text-ink'}`}
                  >
                    {i + 1}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setUserPlaying(!playing)}
                className="ml-2.5 min-h-11 cursor-pointer px-2.5 py-1.5 font-hand text-[22px] text-muted underline"
              >
                {playing ? 'pause' : 'play'}
              </button>
            </div>
            <span
              className="self-start -rotate-[1.5deg] rounded-md px-2.5 font-hand text-xl font-bold text-white"
              style={{ background: TAG_COLOR[scene.step.tag] ?? '#2D5BD7' }}
            >
              {scene.step.tag}
            </span>
            <p aria-live={playing ? 'off' : 'polite'} className="m-0 min-h-28 font-hand text-[clamp(24px,2.6vw,32px)] leading-[1.15] font-bold">
              {scene.step.cap}
            </p>
          </div>
          <div className="flex flex-[1_1_300px] flex-col gap-1.5 border-l-2 border-dashed border-line pl-5 text-[15px] leading-normal">
            <span className="font-semibold">
              {c.role} · {c.dates}
            </span>
            <span className="text-muted">{c.place}</span>
            <span>{c.stack}</span>
            {c.badge && <span className="mt-1 self-start bg-sun px-1.5 font-hand text-[21px] font-bold">★ {c.badge}</span>}
          </div>
        </div>
      </div>
      <div className="mt-[18px] flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 rounded-2xl border-2 border-dashed border-[#CFC8B8] px-[22px] py-[18px]">
        <span className="font-hand text-[26px]">does your team have a mess like this?</span>
        <a href={`mailto:${EMAIL}?subject=A%20mess%20worth%20fixing`} className="rounded-full bg-ink px-5 py-3 font-semibold text-paper">
          Tell me about it →
        </a>
      </div>
    </section>
  );
}
