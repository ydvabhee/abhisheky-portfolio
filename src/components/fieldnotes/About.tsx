'use client';

import { useState } from 'react';
import { useReducedMotion } from './hooks';

/**
 * The V1.4 "how i got into code" story needs these two filled in, e.g.
 * FIRST_BUILD = 'a website for a friend' and HOW_LEARNED = 'late nights in
 * college and a lot of tutorials'. Until both are, the garden story shows, so
 * the page never shows a placeholder.
 */
const FIRST_BUILD = '';
const HOW_LEARNED = '';

const BACK_NOTES = [
  'badminton most weekends',
  'swims when a bug won’t budge',
  'keeps plants alive (mostly)',
  'making a maze game, just for fun',
  'says “kia ora” before his first chai',
];

/** A polaroid you can flip over to read the notes on the back. */
function Polaroid() {
  const [flip, setFlip] = useState(false);
  const reduced = useReducedMotion();
  const face = 'absolute inset-0 border-2 border-ink [backface-visibility:hidden]';
  return (
    <div className="relative flex flex-col items-center gap-2.5">
      <button
        type="button"
        onClick={() => setFlip((x) => !x)}
        aria-pressed={flip}
        aria-label={flip ? 'Flip the photo back' : 'Flip the photo to read the notes on the back'}
        className="h-[280px] w-[220px] cursor-pointer text-left [perspective:900px]"
      >
        <span
          className="relative block size-full [transform-style:preserve-3d]"
          style={{
            transform: `rotate(-3deg) rotateY(${flip ? 180 : 0}deg)`,
            transition: reduced ? 'none' : 'transform 650ms cubic-bezier(.3,.8,.3,1)',
          }}
        >
          <span className={`${face} flex flex-col gap-2 bg-white px-3 pt-3 pb-3.5 shadow-[4px_5px_0_rgba(27,27,27,0.15)]`}>
            {/* plain img: Next image optimisation is not set up for the Cloudflare build */}
            <img src="/assets/profile.jpg" alt="Abhishek smiling outdoors, with green hills behind him" width={196} height={216} loading="lazy" className="block h-[216px] w-full bg-sand object-cover object-[50%_30%]" />
            <span className="text-center font-hand text-xl font-bold">that&apos;s me</span>
          </span>
          <span
            className={`${face} flex flex-col gap-1 bg-[#FFFCF2] bg-[repeating-linear-gradient(180deg,transparent_0_25px,#E7DFC9_25px_26px)] px-3.5 pt-3.5 pb-3 font-hand shadow-[-4px_5px_0_rgba(27,27,27,0.15)] [transform:rotateY(180deg)]`}
          >
            <span className="text-lg leading-[1.2] font-bold text-clay">notes on the back:</span>
            <ul className="flex flex-col gap-0.5 text-[16.5px] leading-[1.2]">
              {BACK_NOTES.map((n) => (
                <li key={n} className="flex items-baseline gap-1.5">
                  <span aria-hidden="true" className="text-[#2E8B57]">✿</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </span>
        </span>
      </button>
      <span aria-hidden="true" className="-rotate-2 font-hand text-xl text-muted">
        {flip ? 'flip it back ↺' : 'psst, flip the photo ↻'}
      </span>
    </div>
  );
}

export default function About() {
  const story = FIRST_BUILD && HOW_LEARNED;
  return (
    <section id="about" className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-8 py-24">
      <div className="relative flex min-h-[340px] flex-[1_1_320px] justify-center">
        <svg aria-hidden="true" viewBox="0 0 420 300" className="absolute bottom-0 left-0 h-auto w-full max-w-[440px]" fill="none" stroke="#1B1B1B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 260 C 120 254, 300 266, 410 258" />
          <path d="M20 260 L20 170 L30 160 L40 170 L40 260 M60 260 L60 170 L70 160 L80 170 L80 260 M10 196 L90 196 M10 230 L90 230" />
          <path d="M330 260 C 328 220, 332 196, 330 160" />
          <path d="M330 214 C 310 200, 294 204, 286 192 C 304 182, 322 194, 330 214 Z" fill="#CFE8D6" />
          <g fill="#FFB3C7">
            <circle cx="330" cy="146" r="11" />
            <circle cx="344" cy="160" r="11" />
            <circle cx="316" cy="160" r="11" />
          </g>
          <circle cx="330" cy="156" r="6" fill="#FFE45C" />
          <path d="M360 234 L400 234 L396 260 L364 260 Z" stroke="#2D5BD7" fill="#FFFFFF" />
        </svg>
        <Polaroid />
      </div>
      <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-[18px]">
        <span className="font-hand text-[22px] text-muted">the long version, since you scrolled this far</span>
        {story ? (
          <>
            <h2 className="section-title">how i got into code.</h2>
            <p className="m-0 text-lg leading-[1.65]">
              The first thing I ever built was {FIRST_BUILD}. It barely worked. But the moment it did, I was hooked. Something was broken, I poked at it, and then it wasn&apos;t.
            </p>
            <p className="m-0 text-lg leading-[1.65]">
              I learned the way most of us do: {HOW_LEARNED}. I broke a lot of things on the way. I still like that part best, the bit where something is wrong and nobody knows why yet.
            </p>
          </>
        ) : (
          <>
            <h2 className="section-title">it started in a garden.</h2>
            <p className="m-0 text-lg leading-[1.65]">
              My hometown garden taught me the job before any codebase did: notice what&apos;s struggling, find the real cause, be patient with the fix. Now I do the same with software. Full-stack, data integration and AI, for teams in India and New Zealand.
            </p>
          </>
        )}
        <p className="m-0 text-lg leading-[1.65]">
          Five years and four teams later, the systems are bigger and the people around me are better. The feeling is the same. Something that didn&apos;t work, now does, and someone&apos;s day got a little easier.
        </p>
      </div>
    </section>
  );
}
