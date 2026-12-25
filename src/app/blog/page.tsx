import Link from 'next/link';
import Nav from '@/components/fieldnotes/Nav';

export default function BlogIndex() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-[1200px] px-8 pt-16 pb-24">
        <h1 className="section-title">writing</h1>
        <p className="mt-6 text-xl text-muted">Articles coming soon.</p>
        <Link href="/" className="mt-8 inline-block font-hand text-2xl font-bold underline hover:text-sky">
          ← back home
        </Link>
      </main>
    </div>
  );
}
