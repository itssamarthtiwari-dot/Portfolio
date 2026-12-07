import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';
import SceneFallback from '@/components/three/SceneFallback';
import { scrollToSection } from '@/lib/navigation';
import { usePrefersReducedMotion } from '@/lib/hooks';

const HeroScene = lazy(() => import('@/components/three/HeroScene'));

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => setWebgl(hasWebGL()), []);

  return (
    <section id="home" aria-label="Introduction" data-nav-theme="dark" className="relative isolate overflow-hidden bg-[#050F20] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#040B18_0%,#071A35_52%,#062B3B_100%)]" />
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="absolute -bottom-48 right-0 h-[34rem] w-[34rem] rounded-full bg-teal-400/10 blur-[120px]" />
        <div className="dark-grid absolute inset-0 opacity-35" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-300/40 to-transparent" />
      </div>

      <div className="section-pad relative z-10 mx-auto grid min-h-[min(900px,100svh)] w-full max-w-[110rem] items-center gap-8 pb-16 pt-28 sm:gap-12 sm:pb-20 lg:grid-cols-[1fr_1fr] lg:gap-8 lg:pt-24">
        <div className="max-w-2xl">
          <motion.div initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-white/75">AI · Technology · Building</span>
          </motion.div>

          <motion.h1 initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08 }} className="mt-8 font-display text-[clamp(3.25rem,8.2vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.075em]">
            IDEAS INTO<br />
            <span className="bg-gradient-to-r from-[#DCEBFF] via-[#75A9FF] to-[#65E1D1] bg-clip-text font-serif font-normal italic tracking-[-0.045em] text-transparent">reality.</span>
          </motion.h1>

          <motion.p initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="mt-8 max-w-xl text-[15px] leading-[1.85] text-blue-50/65 sm:text-lg">
            I'm Samarth Tiwari — exploring artificial intelligence, building technology, and turning ambitious ideas into real products. This is where I share the process.
          </motion.p>

          <div className="mt-9 flex flex-wrap gap-3">
            <MagneticButton onClick={() => scrollToSection('projects', reduced)} ariaLabel="Explore my work">
              Explore my work <ArrowUpRight size={16} aria-hidden />
            </MagneticButton>
            <MagneticButton variant="ghostLight" onClick={() => scrollToSection('contact', reduced)} ariaLabel="Get in touch">
              Get in touch
            </MagneticButton>
          </div>

          <div className="mt-12 grid max-w-lg grid-cols-2 gap-5 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div><p className="text-[9px] uppercase tracking-[0.24em] text-white/40">FOCUS</p><p className="mt-2 text-sm font-medium text-white/85">AI & technology</p></div>
            <div><p className="text-[9px] uppercase tracking-[0.24em] text-white/40">CURRENT PROJECT</p><p className="mt-2 text-sm font-medium text-white/85">STATIC APEX</p></div>
            <div className="col-span-2 sm:col-span-1"><p className="text-[9px] uppercase tracking-[0.24em] text-white/40">PHILOSOPHY</p><p className="mt-2 text-sm font-medium text-white/85">Learn · Build · Share</p></div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="relative aspect-square max-h-[min(76vw,650px)] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(30,91,180,0.25),rgba(4,14,29,0.8)_68%)] shadow-[0_45px_140px_-55px_rgba(0,0,0,0.95)] sm:rounded-[2.5rem]">
            <div className="dark-grid absolute inset-0 opacity-30" />
            <div className="absolute inset-0" aria-hidden>
              {webgl !== false && <Suspense fallback={<SceneFallback />}>{webgl === null ? null : <HeroScene reducedMotion={reduced} />}</Suspense>}
              {webgl === false && <SceneFallback />}
            </div>
            <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/65">STATIC APEX · CORE CONCEPT</span>
            </div>
            <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-end justify-between border-t border-white/10 pt-4 sm:inset-x-7 sm:bottom-7">
              <span className="text-[9px] uppercase tracking-[0.22em] text-white/45">Private-first intelligence</span>
              <span className="text-[9px] uppercase tracking-[0.22em] text-teal-200/70">In development</span>
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-5 right-5 rounded-full border border-teal-200/20 bg-[#071A2D]/90 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-teal-100/80 shadow-xl backdrop-blur sm:right-10">
            Adaptive intelligence architecture
          </div>
        </div>
      </div>

      <button type="button" onClick={() => scrollToSection('about', reduced)} aria-label="Scroll to about section" className="focus-ring absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45 transition-colors hover:text-white sm:flex">
        Scroll to explore <ArrowDown size={13} aria-hidden />
      </button>
    </section>
  );
}
