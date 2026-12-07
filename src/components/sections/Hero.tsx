import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';
import MagneticButton from '@/components/ui/MagneticButton';
import { scrollToSection } from '@/lib/navigation';
import { usePrefersReducedMotion } from '@/lib/hooks';

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  return (
    <section id="home" aria-label="Introduction" data-nav-theme="dark" className="hero-section relative isolate min-h-[100svh] overflow-hidden text-[#E8EEF7]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-ribs absolute inset-0" />
        <div className="hero-light absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,22,46,.18),transparent_62%,rgba(7,22,46,.24))]" />
      </div>
      <div className="section-pad relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[110rem] items-center py-32">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.12fr_.88fr]">
          <div className="relative z-10 max-w-[850px]">
            <motion.div initial={reduced ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.65}} className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#E8EEF7]/25 bg-[#E8EEF7]/[.07] px-4 py-2.5 text-xs text-[#E8EEF7]/90 shadow-[0_8px_30px_rgba(0,0,0,.12)] backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-[#E8EEF7] shadow-[0_0_12px_rgba(232,238,247,.9)]" />
              Hello, I'm Samarth
              <span aria-hidden className="ml-2 h-px w-20 bg-[#E8EEF7]/70" />
            </motion.div>
            <motion.h1 initial={reduced ? false : {opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.08}} className="max-w-[900px] font-display text-[clamp(3.2rem,7.3vw,6.8rem)] font-medium leading-[.98] tracking-[-.065em] text-[#F5F7FB]">
              Crafting a smarter <span className="text-[#BFCBDA]">digital tomorrow.</span>
            </motion.h1>
            <motion.p initial={reduced ? false : {opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.18}} className="mt-8 text-[clamp(1rem,1.5vw,1.3rem)] tracking-wide text-[#E8EEF7]/80">
              Developer <span className="mx-3 text-[#E8EEF7]/55">•</span> Innovator <span className="mx-3 text-[#E8EEF7]/55">•</span> Dreamer
            </motion.p>
            <motion.p initial={reduced ? false : {opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.24}} className="mt-4 max-w-[540px] text-sm leading-[1.8] text-[#E8EEF7]/65 sm:text-base">
              Building advanced solutions, exploring the limits of technology, and turning ideas into reality.
            </motion.p>
            <motion.div initial={reduced ? false : {opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.3}} className="mt-9 flex flex-wrap gap-3">
              <MagneticButton onClick={() => scrollToSection('projects', reduced)} ariaLabel="Explore my work">Explore My Work <ArrowRight size={16} aria-hidden /></MagneticButton>
              <MagneticButton variant="ghostLight" onClick={() => scrollToSection('about', reduced)} ariaLabel="Learn more about me">Learn More <ArrowDown size={15} aria-hidden /></MagneticButton>
            </motion.div>
          </div>
          <motion.div initial={reduced ? false : {opacity:0,scale:.88,rotate:-8}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.1,delay:.16,ease:[.22,1,.36,1]}} className="hero-emblem-wrap relative mx-auto flex aspect-square w-full max-w-[590px] items-center justify-center">
            <div aria-hidden className="hero-emblem-orbit absolute inset-[8%] rounded-full border border-[#E8EEF7]/20" />
            <div aria-hidden className="hero-emblem-orbit hero-emblem-orbit-two absolute inset-[19%] rounded-full border border-[#E8EEF7]/15" />
            <div aria-hidden className="hero-emblem-glow absolute inset-[20%] rounded-full" />
            <span aria-hidden className="hero-metal-s relative select-none font-display text-[clamp(17rem,34vw,31rem)] font-light leading-none tracking-[-.14em]">S</span>
            <span className="absolute bottom-[13%] right-[6%] rounded-full border border-[#E8EEF7]/25 bg-[#07162E]/35 px-4 py-2 text-[9px] font-semibold uppercase tracking-[.28em] text-[#E8EEF7]/75 backdrop-blur-xl">Samarth Tiwari · 001</span>
          </motion.div>
        </div>
      </div>
      <button type="button" onClick={() => scrollToSection('about', reduced)} aria-label="Scroll to about section" className="focus-ring absolute bottom-7 left-8 z-10 flex items-center gap-4 border-l border-[#E8EEF7]/65 py-3 pl-5 text-[10px] font-medium tracking-wide text-[#E8EEF7]/75 transition-colors hover:text-white sm:left-16">
        <span className="flex h-8 w-5 items-center justify-center rounded-full border border-[#E8EEF7]/70"><span className="h-1.5 w-1.5 rounded-full bg-[#E8EEF7]" /></span>
        Scroll to explore
      </button>
      <div className="absolute bottom-7 right-8 z-10 hidden items-center gap-4 rounded-full border border-[#E8EEF7]/20 bg-[#07162E]/35 px-5 py-3 text-[#E8EEF7]/75 backdrop-blur-xl md:flex">
        <span className="text-xs">GitHub</span><span className="h-4 w-px bg-[#E8EEF7]/25" /><span className="text-xs">YouTube</span><span className="h-4 w-px bg-[#E8EEF7]/25" /><span className="text-xs">LinkedIn</span><span className="h-4 w-px bg-[#E8EEF7]/25" /><span className="text-xs">X</span>
      </div>
    </section>
  );
}
