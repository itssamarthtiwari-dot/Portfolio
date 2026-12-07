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
  } catch { return false; }
}

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => setWebgl(hasWebGL()), []);

  return (
    <section id="home" aria-label="Introduction" data-nav-theme="dark" className="relative isolate min-h-[100svh] overflow-hidden bg-[#14213D] text-[#E8EEF7]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(232,238,247,0.12),transparent_43%),linear-gradient(145deg,#101A30_0%,#14213D_58%,#0B1426_100%)]" />
        <div className="absolute inset-0 opacity-[0.14]" style={{backgroundImage:'linear-gradient(rgba(244,237,224,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(244,237,224,.12) 1px,transparent 1px)',backgroundSize:'72px 72px'}} />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E8EEF7]/40 to-transparent" />
      </div>

      <div className="section-pad relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[110rem] flex-col items-center justify-center pb-20 pt-28 text-center">
        <motion.div initial={reduced ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.65}} className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8EEF7]/15 bg-white/[.045] px-4 py-2 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E8EEF7]" />
          <span className="text-[9px] font-semibold uppercase tracking-[.28em] text-[#E8EEF7]/70">A mind for building what’s next</span>
        </motion.div>

        <div className="relative mx-auto w-full max-w-[760px]">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8EEF7]/[.075] blur-[90px]" />
          <div className="relative mx-auto aspect-square w-full max-w-[690px]">
            {webgl !== false && <div className="absolute inset-0">{webgl === null ? <SceneFallback /> : <Suspense fallback={<SceneFallback />}><HeroScene reducedMotion={reduced} /></Suspense>}</div>}
            {webgl === false && <SceneFallback />}
            <div className="pointer-events-none absolute inset-x-0 bottom-[8%] text-center">
              <span className="text-[9px] font-medium uppercase tracking-[.34em] text-[#E8EEF7]/75">STATIC · NEURAL CORE 001</span>
            </div>
          </div>
        </div>

        <motion.div initial={reduced ? false : {opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.16}} className="-mt-2">
          <h1 className="font-display text-[clamp(2.5rem,6vw,5.2rem)] font-medium leading-[.98] tracking-[-.065em]">Samarth Tiwari<span className="text-[#E8EEF7]">.</span></h1>
          <p className="mt-4 font-serif text-[clamp(1.15rem,2.2vw,1.65rem)] italic text-[#E8EEF7]/75">Ideas. Intelligence. Innovation.</p>
          <p className="mt-2 text-[10px] uppercase tracking-[.22em] text-[#E8EEF7]/45 sm:text-xs">Building beyond ordinary.</p>
        </motion.div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <MagneticButton onClick={() => scrollToSection('projects', reduced)} ariaLabel="Explore my projects">Explore my work <ArrowUpRight size={15} aria-hidden /></MagneticButton>
          <MagneticButton variant="ghostLight" onClick={() => scrollToSection('about', reduced)} ariaLabel="About Samarth">A little about me</MagneticButton>
        </div>
      </div>
      <button type="button" onClick={() => scrollToSection('about', reduced)} aria-label="Scroll to about section" className="focus-ring absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[9px] font-semibold uppercase tracking-[.24em] text-[#E8EEF7]/45 transition-colors hover:text-[#E8EEF7] sm:flex">
        Scroll to explore <ArrowDown size={13} aria-hidden />
      </button>
    </section>
  );
}
