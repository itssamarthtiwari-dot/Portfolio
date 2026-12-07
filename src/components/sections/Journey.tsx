import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { JOURNEY_STEPS } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import { usePrefersReducedMotion } from '@/lib/hooks';

function Step({ step, i }: { step: (typeof JOURNEY_STEPS)[number]; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-14 sm:pl-20"
    >
      <span
        aria-hidden
        className={`absolute left-0 top-5 flex h-9 w-9 items-center justify-center rounded-full border-2 bg-white shadow-[0_6px_18px_-10px_rgba(8,27,51,0.5)] ${
          step.future ? 'border-dashed border-slate-400/60' : 'border-slate-500/60'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            step.future ? 'bg-slate-400/70' : 'bg-slate-500'
          }`}
        />
      </span>

      <div className="group relative overflow-hidden rounded-2xl border border-ink-900/[0.08] bg-white/70 p-6 shadow-[0_10px_30px_-26px_rgba(8,27,51,0.5)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-500/25 hover:shadow-[0_24px_60px_-36px_rgba(37,99,235,0.5)] sm:p-7">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
              step.future
                ? 'border-slate-400/30 bg-slate-100 text-slate-700'
                : 'border-slate-400/25 bg-slate-100 text-slate-700'
            }`}
          >
            <span
              aria-hidden
              className={`h-1 w-1 rounded-full ${step.future ? 'bg-slate-500' : 'bg-slate-500'}`}
            />
            {step.phase}
          </span>
          <span aria-hidden className="hidden h-px flex-1 bg-ink-900/10 sm:block" />
          <span className="text-[10px] font-medium tabular-nums tracking-[0.18em] text-slate">
            0{i + 1}
          </span>
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink-900 sm:text-2xl">
          {step.title}
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-[1.75] text-slate sm:text-base">{step.description}</p>
        {step.future && (
          <p className="mt-2 text-xs italic text-slate-700">
            Aspiration — not there yet, but headed there.
          </p>
        )}
        <span
          aria-hidden
          className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-slate-500 to-slate-300 transition-all duration-500 group-hover:w-full"
        />
      </div>
    </motion.li>
  );
}

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const height = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="journey"
      aria-label="The journey"
      className="section-pad relative mx-auto max-w-[110rem] py-24 sm:py-32 lg:py-36"
    >
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            kicker="The journey"
            index="04"
            title={
              <>
                THE JOURNEY IS
                <br />
                JUST{' '}
                <span className="font-serif font-normal italic text-accent-500">beginning.</span>
              </>
            }
          >
            <p>
              A timeline of learning, experiments and the slow compounding of small
              decisions. Still early — and that's the point.
            </p>
          </SectionHeading>

          <div className="mt-10 hidden items-center gap-4 lg:flex">
            <span className="rounded-full border border-ink-900/10 bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate">
              Past
            </span>
            <span aria-hidden className="h-px w-8 bg-ink-900/15" />
            <span className="rounded-full border border-teal-500/25 bg-teal-50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-700">
              Ahead
            </span>
          </div>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute bottom-0 left-[17px] top-0 w-px bg-ink-900/10 sm:left-[19px]" />
          {!reduced && (
            <motion.div
              aria-hidden
              style={{ height }}
              className="absolute left-[17px] top-0 w-px bg-gradient-to-b from-slate-500 to-slate-300 sm:left-[19px]"
            />
          )}
          <ol ref={ref} className="space-y-12">
            {JOURNEY_STEPS.map((step, i) => (
              <Step key={step.title} step={step} i={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
