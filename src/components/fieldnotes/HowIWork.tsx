import type { ReactNode } from 'react';

const POT = (
  <>
    <path d="M70 160 L64 122 L136 122 L130 160 Z" fill="#F3C9A9" />
    <path d="M58 122 L142 122" />
  </>
);

const STEPS: { label: string; title: string; body: string; art: ReactNode }[] = [
  {
    label: '1 · notice',
    title: 'notice what’s wrong',
    body: 'I watch what is really happening before I guess. At Trippl, the CRM and the investment platform kept disagreeing about the same customer.',
    // a drooping plant and a question mark
    art: (
      <>
        {POT}
        <path d="M100 122 C 100 98, 104 82, 120 78 C 134 76, 138 88, 132 98" stroke="#7E8F4E" />
        <path d="M100 106 C 86 106, 78 114, 76 124 C 88 122, 96 116, 100 106 Z" fill="#E6E0B0" stroke="#7E8F4E" />
        <path d="M132 98 C 126 102, 124 110, 130 114 C 136 110, 138 102, 132 98 Z" fill="#E8C2CC" />
        <path d="M150 40 C 150 30, 166 30, 166 40 C 166 48, 158 48, 158 56 M158 64 l0 1" stroke="#C2410C" />
      </>
    ),
  },
  {
    label: '2 · find the root',
    title: 'find the real cause',
    body: 'I dig until I reach the root, not the symptom. The logs showed the two platforms simply were not talking to each other.',
    // roots under a magnifying glass
    art: (
      <>
        <path d="M60 70 L140 70 L132 160 L68 160 Z" fill="#EFE7D6" />
        <path d="M100 70 C 100 52, 100 42, 100 30" stroke="#2E8B57" />
        <path d="M100 48 C 86 44, 80 36, 78 28 C 90 30, 98 38, 100 48 Z" fill="#CFE8D6" stroke="#2E8B57" />
        <path d="M100 72 C 98 92, 86 102, 80 120 M100 78 C 104 98, 118 104, 122 124 M100 82 C 100 106, 96 126, 100 148" stroke="#8B6B4A" />
        <path d="M104 134 C 118 128, 120 146, 108 144 C 98 142, 104 130, 114 136" stroke="#C2410C" strokeWidth="2.6" />
        <circle cx="150" cy="118" r="22" fill="#FFFFFF" fillOpacity="0.4" />
        <path d="M166 134 L184 152" strokeWidth="4" />
      </>
    ),
  },
  {
    label: '3 · fix it properly',
    title: 'fix it so it stays fixed',
    body: 'I pick the fix that lasts, then automate it. At USEReady that was the login bug that kept blocking every release.',
    // staked and tied, with a watering can
    art: (
      <>
        {POT}
        <path d="M124 122 L124 28" stroke="#8B6B4A" strokeWidth="3" />
        <path d="M100 122 C 100 92, 104 72, 104 46" stroke="#2E8B57" />
        <path d="M104 72 L124 68 M103 96 L124 92" stroke="#C2410C" />
        <path d="M102 100 C 86 98, 78 90, 76 80 C 90 82, 98 90, 102 100 Z M104 66 C 88 62, 82 54, 80 46 C 92 48, 100 56, 104 66 Z" fill="#CFE8D6" stroke="#2E8B57" />
        <path d="M16 36 L50 36 L46 60 L20 60 Z M50 42 L68 30" fill="#FFFFFF" stroke="#2D5BD7" />
        <path d="M72 36 l0 7 M78 44 l0 7 M73 52 l0 7" stroke="#2D5BD7" />
      </>
    ),
  },
  {
    label: '4 · check it worked',
    title: 'check it really worked',
    body: 'I measure it with a number people care about. At Superdash, 20% more calls ended in a booked appointment.',
    // in bloom, with a tick
    art: (
      <>
        {POT}
        <path d="M100 122 C 98 96, 102 74, 100 58" stroke="#2E8B57" />
        <path d="M100 100 C 84 96, 76 88, 74 78 C 88 80, 96 88, 100 100 Z M100 86 C 116 80, 124 72, 126 62 C 112 64, 104 72, 100 86 Z" fill="#CFE8D6" stroke="#2E8B57" />
        <g fill="#FFB3C7">
          <circle cx="100" cy="28" r="13" />
          <circle cx="118" cy="40" r="13" />
          <circle cx="111" cy="60" r="13" />
          <circle cx="89" cy="60" r="13" />
          <circle cx="82" cy="40" r="13" />
        </g>
        <circle cx="100" cy="45" r="9" fill="#FFE45C" />
        <circle cx="164" cy="40" r="18" stroke="#1F7A4D" />
        <path d="M155 40 l6 6 l12 -13" stroke="#1F7A4D" strokeWidth="3" />
      </>
    ),
  },
];

export default function HowIWork() {
  return (
    <section id="how" className="mx-auto flex max-w-[1200px] flex-col gap-7 px-8 pt-24 pb-[104px]">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 className="section-title">how i work</h2>
        <p className="m-0 max-w-[460px] font-hand text-2xl text-muted">the same way i look after a struggling plant. each step is something i actually did.</p>
      </div>
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-8">
        {STEPS.map((s) => (
          <li key={s.title} className="flex flex-col gap-2">
            <svg aria-hidden="true" viewBox="0 0 200 170" className="block h-auto w-full max-w-[240px]" fill="none" stroke="#1B1B1B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              {s.art}
            </svg>
            <span className="font-hand text-xl text-[#2E7D52]">{s.label}</span>
            <h3 className="m-0 font-hand text-[32px] leading-none font-bold">{s.title}</h3>
            <p className="m-0 text-[15.5px] leading-[1.6] text-body">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
