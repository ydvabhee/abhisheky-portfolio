/**
 * A short, real quote from a teammate or manager. It stays hidden until it's
 * filled in, so the page never shows a placeholder.
 */
const TESTIMONIAL: { quote: string; name: string; role: string } | null = null;

export default function About() {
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
        <figure className="relative m-0 flex w-[210px] -rotate-3 flex-col gap-2 self-start border-2 border-ink bg-white px-3 pt-3 pb-3.5 shadow-[4px_5px_0_rgba(27,27,27,0.15)]">
          {/* plain img: Next image optimisation is not set up for the Cloudflare build */}
          <img src="/assets/profile.jpg" alt="Abhishek smiling outdoors, with green hills behind him" width={182} height={200} loading="lazy" className="block h-[200px] w-full object-cover" />
          <figcaption className="text-center font-hand text-xl font-bold">that&apos;s me</figcaption>
        </figure>
      </div>
      <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-[18px]">
        <h2 className="section-title">it started in a garden.</h2>
        <p className="m-0 text-lg leading-[1.65]">
          My hometown garden taught me the job before any codebase did: notice what&apos;s struggling, find the real cause, be patient with the fix. Now I do the same with software. Full-stack, data integration and AI, for teams in India and New Zealand.
        </p>
        <p className="m-0 text-lg leading-[1.65]">Off-screen: badminton most weekends, and swimming when I need to think.</p>
        {TESTIMONIAL && (
          <figure className="m-0 mt-2 flex flex-col gap-1.5 border-l-[3px] border-[#2E8B57] bg-sand px-[18px] py-3.5">
            <blockquote className="m-0 text-[17px] leading-[1.55] italic">{TESTIMONIAL.quote}</blockquote>
            <figcaption className="text-sm text-muted">
              {TESTIMONIAL.name}, {TESTIMONIAL.role}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
