import Nav from '@/components/fieldnotes/Nav';
import ScrollVine from '@/components/fieldnotes/ScrollVine';
import Hero from '@/components/fieldnotes/Hero';
import Work from '@/components/fieldnotes/Work';
import HowIWork from '@/components/fieldnotes/HowIWork';
import SideQuests from '@/components/fieldnotes/SideQuests';
import About from '@/components/fieldnotes/About';
import Contact from '@/components/fieldnotes/Contact';

export default function Home() {
  return (
    <>
      <ScrollVine />
      <Nav />
      <main>
        <Hero />
        <Work />
        <HowIWork />
        <SideQuests />
        <About />
        <Contact />
      </main>
    </>
  );
}
