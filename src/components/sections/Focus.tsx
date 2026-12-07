import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Building2,
  Code2,
  FlaskConical,
  Rocket,
} from 'lucide-react';
import { FOCUS_AREAS } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

const ICONS = [BrainCircuit, Rocket, Building2, Code2, FlaskConical, Boxes];

export default function Focus() {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--fx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--fy', `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="focus"
      aria-label="Focus areas"
      className="relative overflow-hidden bg-ice py-24 sm:py-32 lg:py-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blue-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(125,137,150,0.10),transparent_66%)] blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(174,183,194,0.12),transparent_66%)] blur-3xl" />
        <span className="pointer-events-none absolute -left-6 bottom-6 select-none font-display text-[14rem] font-bold leading-none text-stroke opacity-50 lg:text-[20rem]">
          06
        </span>
      </div>

      <div className="section-pad relative mx-auto max-w-[110rem]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Focus areas"
            index="03"
            title={
              <>
                WHERE MY ATTENTION{' '}
                <span className="font-serif font-normal italic text-accent-500">goes.</span>
              </>
            }
          >
            <p>Six threads I keep pulling on — the raw material for everything I want to build.</p>
          </SectionHeading>
          <div className="hidden items-center gap-3 lg:flex">
            <span aria-hidden className="h-px w-10 bg-ink-900/20" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate">
              01 — 06
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS_AREAS.map((area, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
                onMouseMove={handleMove}
                className="group relative overflow-hidden rounded-2xl border border-ink-900/[0.08] bg-white/85 p-7 shadow-[0_10px_30px_-24px_rgba(8,27,51,0.4)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/30 hover:shadow-[0_26px_60px_-34px_rgba(37,99,235,0.5)]"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(240px circle at var(--fx, 50%) var(--fy, 50%), rgba(174,183,194,0.10), transparent 72%)',
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(174,183,194,0.14),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-500/15 bg-gradient-to-br from-white to-accent-50 text-accent-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-300 group-hover:border-slate-400/30 group-hover:from-slate-100 group-hover:to-white group-hover:text-slate-600">
                    <Icon size={18} strokeWidth={1.8} aria-hidden />
                  </span>
                  <span className="font-serif text-xl italic leading-none text-slate">
                    {area.glyph}
                  </span>
                </div>

                <h3 className="relative mt-6 font-display text-lg font-semibold tracking-tight text-ink-900">
                  {area.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-slate">{area.description}</p>

                <ArrowUpRight
                  size={16}
                  className="absolute bottom-6 right-6 translate-y-1 text-ink-900/20 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-accent-500 group-hover:opacity-100"
                  aria-hidden
                />

                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-slate-500 to-slate-300 transition-all duration-500 group-hover:w-full"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
