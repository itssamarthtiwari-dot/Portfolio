import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Hammer, Lightbulb } from 'lucide-react';
import SceneFallback from '@/components/three/SceneFallback';
import SectionHeading from '@/components/ui/SectionHeading';
import { useInViewOnce, usePrefersReducedMotion } from '@/lib/hooks';

const AboutScene = lazy(() => import('@/components/three/AboutScene'));

const TRAITS = [
  { icon: Compass, label: 'Curious' },
  { icon: Lightbulb, label: 'Exploring' },
  { icon: Hammer, label: 'Building' },
];

function CountStat({ value, label }: { value: number; label: string }) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.5);
  const reduced = usePrefersReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value]);

  return (
    <div ref={ref}>
      <dt className="font-display text-2xl font-bold tabular-nums tracking-tight text-ink-900">
        {String(display).padStart(2, '0')}
      </dt>
      <dd className="mt-1.5 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-slate">
        {label}
      </dd>
    </div>
  );
}

export default function About() {
  const { ref: sceneRef, inView: sceneInView } = useInViewOnce<HTMLDivElement>(0.15);

  return (
    <section
      id="about"
      aria-label="About Samarth"
      className="section-pad relative mx-auto max-w-[110rem] py-24 sm:py-32 lg:py-36"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 top-8 hidden select-none font-display text-[clamp(4rem,9vw,8.5rem)] font-bold leading-none text-stroke xl:block"
      >
        BUILDER
      </span>
      <div className="grid items-center gap-14 min-[900px]:grid-cols-[1.05fr_0.95fr] min-[900px]:gap-14 lg:gap-20">
        <div>
          <SectionHeading
            kicker="About"
            index="01"
            title={
              <>
                CURIOUS BY NATURE.
                <br />
                <span className="font-serif font-normal italic tracking-[-0.01em] text-accent-500">
                  Builder by choice.
                </span>
              </>
            }
          >
            <p className="mb-5">
              I'm Samarth Tiwari. I'm interested in the intersection of artificial
              intelligence, technology, entrepreneurship and creativity.
            </p>
            <p className="mb-5">
              I'm currently exploring how ideas can become real products, how AI can
              solve meaningful problems, and how technology can shape the future.
            </p>
            <p>
              This website is where I document what I'm learning, what I'm building,
              and where the journey takes me.
            </p>
          </SectionHeading>

          <div className="mt-9 flex flex-wrap gap-2.5">
            {TRAITS.map(({ icon: Icon, label }, i) => (
              <motion.span
                key={label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700 shadow-[0_6px_18px_-12px_rgba(8,27,51,0.4)]"
              >
                <Icon size={13} className="text-accent-500" aria-hidden />
                {label}
              </motion.span>
            ))}
          </div>

          <div className="mt-9 flex items-center gap-4">
            <span aria-hidden className="h-px w-12 bg-ink-900/15" />
            <p className="font-serif text-xl italic text-ink-700">Samarth Tiwari</p>
          </div>

          <dl className="mt-9 grid max-w-md grid-cols-3 gap-5 border-t border-ink-900/10 pt-7">
            <CountStat value={3} label="Active builds" />
            <CountStat value={6} label="Focus areas" />
            <CountStat value={1} label="Long-term mission" />
          </dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative h-[380px] overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#0A2242,#04101F_72%)] shadow-[0_40px_100px_-42px_rgba(8,27,51,0.65)] sm:h-[480px]">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="dark-grid absolute inset-0 opacity-35" />
              <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.32),transparent_66%)] blur-2xl" />
              <div className="absolute -bottom-12 -left-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(22,184,166,0.24),transparent_66%)] blur-2xl" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <div ref={sceneRef} className="absolute inset-0" aria-hidden>
              {sceneInView && (
                <Suspense fallback={<SceneFallback />}>
                  <AboutScene />
                </Suspense>
              )}
            </div>

            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#04101F]/85 via-[#04101F]/30 to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#04101F]/90 via-[#04101F]/40 to-transparent" />

            <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-teal-300" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/60">
                The builder's stack
              </span>
            </div>

            <div className="pointer-events-none absolute right-5 top-5 hidden items-center gap-2 rounded-full border border-teal-300/20 bg-teal-400/10 px-3 py-1 backdrop-blur-md sm:flex">
              <span className="h-1 w-1 rounded-full bg-teal-300" />
              <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-teal-100/80">
                Private by design
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/40">
                  Discipline
                </p>
                <p className="mt-1 font-display text-sm font-medium text-white/85">
                  Learn · Build · Document
                </p>
              </div>
              <span className="font-serif text-2xl italic text-white/30">01</span>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-14 left-8 hidden whitespace-nowrap rounded-2xl border border-ink-900/10 bg-white px-5 py-3.5 shadow-[0_24px_50px_-24px_rgba(8,27,51,0.45)] sm:block">
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-slate">Currently</p>
            <p className="mt-1 font-display text-sm font-semibold text-ink-900">
              Building STATIC APEX
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
