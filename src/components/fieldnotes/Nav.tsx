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
  { href: '/#work', label: "Where I've worked" },
  { href: '/#how', label: 'How I work' },
  { href: '/#quests', label: 'Side quests' },
  { href: '/#about', label: 'About' },
];

export default function Nav() {
  return (
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-8 py-[22px]">
      <a href="/#top" className="flex items-center gap-2.5 hover:text-sky">
        <Logo />
        <span className="font-hand text-2xl font-bold">abhishek k. yadav</span>
      </a>
      <nav aria-label="Main" className="flex flex-wrap items-center gap-[26px] text-[15px] font-medium">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="py-2.5 hover:text-sky">
            {l.label}
          </a>
        ))}
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-[18px] py-[11px] text-paper">
          Résumé ↗
        </a>
      </nav>
    </header>
  );
}
