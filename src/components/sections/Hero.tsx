import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';
import { scrollToSection } from '@/lib/navigation';
import { usePrefersReducedMotion } from '@/lib/hooks';

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  return (
    <section id="home" aria-label="Introduction" className="hero-section relative isolate min-h-[100svh] overflow-hidden text-[#0B1F3A]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-ribs absolute inset-0" />
        <div className="hero-light absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(244,237,224,.12),transparent_58%,rgba(185,216,255,.12))]" />
      </div>

      <div className="section-pad relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[110rem] items-center pb-24 pt-32 sm:pb-28">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="relative z-10 max-w-[780px]">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .65 }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#0B1F3A]/10 bg-white/65 px-4 py-2.5 text-[11px] font-semibold tracking-wide text-[#0B1F3A]/75 shadow-[0_8px_28px_-18px_rgba(11,31,58,.24)] backdrop-blur-xl"
            >
              <Sparkles size={13} className="text-[#356AE6]" aria-hidden />
              Curious mind. Building in progress.
            </motion.div>

            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .8, delay: .08 }}
              className="max-w-[850px] font-display text-[clamp(3.35rem,7.4vw,7.1rem)] font-semibold leading-[.94] tracking-[-.075em] text-[#0B1F3A]"
            >
              I’m Samarth.
              <br />
              <span className="text-gradient">I build what’s next.</span>
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, delay: .18 }}
              className="mt-7 max-w-[590px] text-[clamp(1rem,1.45vw,1.22rem)] leading-[1.75] text-[#0B1F3A]/70"
            >
              Exploring AI, software and entrepreneurship — turning ambitious ideas into useful digital products, one experiment at a time.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, delay: .26 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <MagneticButton onClick={() => scrollToSection('projects', reduced)} ariaLabel="Explore my work">
                Explore My Work <ArrowRight size={16} aria-hidden />
              </MagneticButton>
              <MagneticButton variant="ghostLight" onClick={() => scrollToSection('about', reduced)} ariaLabel="Learn more about me">
                More About Me <ArrowDown size={15} aria-hidden />
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: .7, delay: .42 }}
              className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#0B1F3A]/10 pt-6"
            >
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-[#0B1F3A]">01</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-[#0B1F3A]/50">Flagship project</p>
              </div>
              <span aria-hidden className="h-9 w-px bg-[#0B1F3A]/10" />
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-[#0B1F3A]">06</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-[#0B1F3A]/50">Areas of focus</p>
              </div>
              <span aria-hidden className="h-9 w-px bg-[#0B1F3A]/10" />
              <div className="min-w-[150px]">
                <p className="font-display text-base font-semibold tracking-tight text-[#0B1F3A]">Always learning</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-[#0B1F3A]/50">Building in public</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: .94, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: .12, ease: [.22, 1, .36, 1] }}
            className="hero-feature relative mx-auto w-full max-w-[590px]"
          >
            <div aria-hidden className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle,rgba(53,106,230,.16),transparent_68%)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[linear-gradient(145deg,rgba(255,255,255,.88),rgba(225,237,255,.76)_55%,rgba(244,237,224,.9))] p-5 shadow-[0_35px_100px_-48px_rgba(11,31,58,.34)] backdrop-blur-2xl sm:rounded-[2.4rem] sm:p-7">
              <div aria-hidden className="blue-grid absolute inset-0 opacity-40" />
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-[.28em] text-[#0B1F3A]/50">Personal portfolio / 001</span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#356AE6]/15 bg-white/65 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.16em] text-[#356AE6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#356AE6]" /> In progress
                  </span>
                </div>

                <div className="relative mx-auto mt-7 flex aspect-[1.08/1] max-h-[390px] items-center justify-center overflow-hidden rounded-[1.6rem] border border-white/80 bg-[radial-gradient(ellipse_at_50%_42%,rgba(185,216,255,.8),rgba(244,237,224,.72)_60%,rgba(255,255,255,.5))]">
                  <div aria-hidden className="absolute h-[76%] aspect-square rounded-full border border-[#356AE6]/15" />
                  <div aria-hidden className="absolute h-[60%] aspect-square rotate-[-24deg] rounded-[42%] border border-[#356AE6]/20" />
                  <div aria-hidden className="absolute h-[44%] aspect-square rounded-full border border-white/90 shadow-[0_0_55px_rgba(53,106,230,.13),inset_0_0_35px_rgba(255,255,255,.8)]" />
                  <span aria-hidden className="hero-metal-s relative select-none font-display text-[clamp(13rem,28vw,22rem)] font-semibold leading-none tracking-[-.14em]">S</span>
                  <span className="absolute bottom-4 right-4 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[.22em] text-[#0B1F3A]/55 backdrop-blur-md">Samarth Tiwari</span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[.24em] text-[#356AE6]">Currently building</p>
                    <p className="mt-1.5 font-display text-2xl font-semibold tracking-[-.045em] text-[#0B1F3A]">STATIC APEX</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#0B1F3A]/55">A privacy-first personal AI system.</p>
                  </div>
                  <span className="inline-flex w-fit items-center rounded-full border border-[#0B1F3A]/10 bg-white/60 px-3 py-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#0B1F3A]/55">AI · Software · Ideas</span>
                </div>
              </div>
            </div>
            <div aria-hidden className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-[0_18px_45px_-28px_rgba(11,31,58,.35)] backdrop-blur-xl sm:block">
              <span className="block text-[8px] font-bold uppercase tracking-[.22em] text-[#0B1F3A]/45">The approach</span>
              <span className="mt-1 block font-serif text-lg italic text-[#0B1F3A]">Learn. Build. Improve.</span>
            </div>
          </motion.div>
        </div>
      </div>

      <button type="button" onClick={() => scrollToSection('about', reduced)} aria-label="Scroll to about section" className="focus-ring absolute bottom-6 left-8 z-10 hidden items-center gap-3 border-l border-[#0B1F3A]/25 py-2 pl-4 text-[10px] font-semibold uppercase tracking-[.2em] text-[#0B1F3A]/55 transition-colors hover:text-[#356AE6] sm:flex">
        <span className="flex h-7 w-4 items-center justify-center rounded-full border border-[#0B1F3A]/40"><span className="h-1.5 w-1.5 rounded-full bg-[#356AE6]" /></span>
        Scroll to explore
      </button>
    </section>
  );
}
