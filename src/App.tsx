import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Focus from '@/components/sections/Focus';
import Journey from '@/components/sections/Journey';
import Philosophy from '@/components/sections/Philosophy';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Backdrop from '@/components/ui/Backdrop';
import ScrollBrandTrail from '@/components/ui/ScrollBrandTrail';
import CommandPalette from '@/components/ui/CommandPalette';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }
      const target = event.target as HTMLElement | null;
      const typing =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (!typing && event.key === '/') {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!paletteOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPaletteOpen(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [paletteOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <a
          href="#main-content"
          className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
        >
          Skip to content
        </a>
        <Backdrop />
        <ScrollBrandTrail />
        <Cursor />
        <ScrollProgress />
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[45] opacity-[0.04]" />
        <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
        <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
        <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
          <Hero />
          <About />
          <Projects />
          <Focus />
          <Journey />
          <Philosophy />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer onOpenCommandPalette={() => setPaletteOpen(true)} />
        </div>
      </div>
    </MotionConfig>
  );
}
