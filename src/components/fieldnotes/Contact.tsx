import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from './links';

/**
 * What you're open to, e.g. "I'm open to full-time roles and freelance
 * projects." Left empty, only the reply-time line shows.
 */
const OPEN_TO = '';

export default function Contact() {
  const link = 'text-paper underline hover:text-sun';
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-8 py-24">
        <span className="-rotate-2 self-start font-hand text-[30px] font-bold text-sun">got something messy?</span>
        <h2 className="m-0 font-hand text-[clamp(52px,7.5vw,104px)] leading-[0.9] font-bold">let&apos;s build it together.</h2>
        <p className="m-0 text-lg leading-[1.6] text-[#E6E1D6]">{OPEN_TO ? `${OPEN_TO} ` : ''}I usually reply within a day.</p>
        <div className="flex flex-wrap gap-3 pt-1.5">
          <a href={`mailto:${EMAIL}`} className="rounded-full bg-sun px-[26px] py-4 text-base font-semibold text-ink">
            Email me →
          </a>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-paper px-6 py-3.5 text-base font-semibold text-paper hover:text-sun">
            Résumé (PDF) ↗
          </a>
        </div>
        <p className="m-0 text-[15px]">
          <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a> ·{' '}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a> ·{' '}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
        </p>
      </div>
    </section>
  );
}
