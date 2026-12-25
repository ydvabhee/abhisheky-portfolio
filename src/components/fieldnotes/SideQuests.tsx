'use client';

import { useRef } from 'react';
import { useFrames } from './hooks';

const PACKETS = [
  { no: '01', title: 'voxtalk', body: 'real-time chat with voice and video calls. react, nestjs, socket.io, redis, postgres.', status: 'fully grown', ink: '#1F7A4D', paper: '#F6E7CF',
    d1: 'M14 12 L66 12 L66 40 L36 40 L24 52 L24 40 L14 40 Z', f1: '#C9D9F3', d2: 'M50 34 L106 34 L106 62 L96 62 L96 72 L86 62 L50 62 Z', f2: '#FFE45C', d3: 'M24 22 L56 22 M24 30 L46 30 M60 44 L96 44 M60 52 L86 52' },
  { no: '02', title: 'chappi.ai', body: 'a chrome extension you can ask about the page you’re reading. llama, langchain, qdrant.', status: 'fully grown', ink: '#1F7A4D', paper: '#E6F0DE', link: 'https://github.com/ydvabhee/chappi.ai',
    d1: 'M10 10 L110 10 L110 70 L10 70 Z', f1: '#FFFFFF', d2: 'M64 32 L102 32 L102 54 L80 54 L74 62 L74 54 L64 54 Z', f2: '#CFE8D6', d3: 'M10 22 L110 22 M20 34 L52 34 M20 44 L48 44 M20 54 L40 54' },
  { no: '03', title: 'maze monster chase', body: 'a little mobile game for android and ios, made in unity.', status: 'still growing', ink: '#C2410C', paper: '#F3DDE3',
    d1: 'M14 8 L106 8 L106 72 L14 72 Z', f1: '#FFFFFF', d2: 'M86 58 C 86 50, 98 50, 98 58 L98 66 L86 66 Z', f2: '#E3C9F3', d3: 'M14 30 L60 30 M40 30 L40 52 M78 52 L106 52 M78 8 L78 52 M14 52 L40 52' },
];
const BASE_TILT = [-1.5, 1, -0.5];
const ZIGZAG = 'M0 2 ' + Array.from({ length: 24 }, (_, i) => `L${(i + 1) * 10} ${i % 2 ? 2 : 12}`).join(' ');

export default function SideQuests() {
  const ref = useRef<HTMLDivElement>(null);
  const { f } = useFrames(ref);

  return (
    <section id="quests" className="bg-sand">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-8 pt-[88px] pb-24">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="section-title">side quests</h2>
          <p className="m-0 max-w-[420px] font-hand text-2xl text-muted">seeds i plant after hours. some grew, some are still in the ground.</p>
        </div>
        <p className="mt-1.5 self-end font-hand text-[21px] text-muted">scroll sideways for more →</p>
        <div
          ref={ref}
          role="region"
          aria-label="Side projects, scroll sideways for more"
          tabIndex={0}
          className="-mx-8 snap-x snap-mandatory overflow-x-auto overflow-y-hidden px-8 pb-5"
        >
          <div className="relative flex w-max gap-7 pt-[34px]">
            <svg aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute top-0 -right-8 -left-8 h-11 w-[calc(100%+4rem)]" fill="none">
              <path d="M0 14 C 300 52, 900 52, 1200 14" stroke="#8B6B4A" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            {PACKETS.map((pk, i) => {
              const rot = Math.sin(f / 18 + i * 1.3) * 1.6 + BASE_TILT[i];
              return (
                <article key={pk.no} className="relative flex-[0_0_264px] origin-top snap-start pt-[18px]" style={{ transform: `rotate(${rot.toFixed(2)}deg)` }}>
                  {/* the clothes peg */}
                  <span aria-hidden="true" className="absolute -top-[18px] left-1/2 z-[1] -ml-[7px] h-[30px] w-3.5 rounded-[3px] border-2 border-ink bg-[#C98B5B]" />
                  <div className="rounded-[6px_6px_14px_14px] border-2 border-ink px-[18px] pb-[18px] shadow-[3px_4px_0_rgba(27,27,27,0.18)]" style={{ background: pk.paper }}>
                    <svg aria-hidden="true" viewBox="0 0 240 14" preserveAspectRatio="none" className="mb-2.5 block h-3 w-full" fill="none">
                      <path d={ZIGZAG} stroke="#1B1B1B" strokeWidth="1.6" />
                    </svg>
                    <span className="font-hand text-[17px] text-muted">seed packet no. {pk.no}</span>
                    <div className="mt-2 mb-2.5 rounded-[50%_50%_8px_8px/30%_30%_8px_8px] border-2 border-ink bg-paper px-2 pt-2.5 pb-1.5">
                      <svg aria-hidden="true" viewBox="0 0 120 80" className="block h-[92px] w-full" fill="none" stroke="#1B1B1B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={pk.d1} fill={pk.f1} />
                        <path d={pk.d2} fill={pk.f2} />
                        <path d={pk.d3} />
                      </svg>
                    </div>
                    <h3 className="m-0 font-hand text-[30px] leading-none font-bold">{pk.title}</h3>
                    <p className="mt-1.5 mb-3 text-sm leading-[1.55] text-body">{pk.body}</p>
                    <div className="flex items-center justify-between gap-2.5">
                      <span className="-rotate-4 rounded-full border-2 px-2.5 font-hand text-[19px] font-bold" style={{ color: pk.ink, borderColor: pk.ink }}>
                        {pk.status}
                      </span>
                      {pk.link && (
                        <a href={pk.link} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold underline hover:text-sky">
                          github ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
