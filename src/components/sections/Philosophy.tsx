import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PRINCIPLES } from '@/lib/data';
import { usePrefersReducedMotion } from '@/lib/hooks';

const WORDS = ['THINK', 'BIG.', 'START', 'SMALL.', 'BUILD', 'RELENTLESSLY.'];

export default function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 50, reduced ? 0 : -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 26, reduced ? 0 : -26]);

  return (
    <section
      ref={ref}
      id="philosophy"
      aria-label="Personal philosophy"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-ink-900 py-28 text-white sm:py-36 lg:py-44"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(150deg,#04101F,#081B33_55%,#0A2242)]" />
        <div className="aurora-a absolute -left-[10%] top-[-20%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.3),transparent_66%)] blur-[80px]" />
        <div className="aurora-b absolute -right-[8%] bottom-[-18%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(22,184,166,0.2),transparent_66%)] blur-[80px]" />
        <div className="dark-grid absolute inset-0 opacity-40" />
        <div className="grain absolute inset-0 opacity-[0.12]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* orbital geometry */}
        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
          <div className="orbit-slow relative h-[820px] w-[820px] rounded-full border border-white/[0.06]">
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-300/90 shadow-[0_0_16px_rgba(92,214,200,0.85)]" />
            <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent-300/70" />
          </div>
        </div>
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05] sm:h-[560px] sm:w-[560px]" />
        <div className="absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05] sm:h-[300px] sm:w-[300px]" />
        <span className="pointer-events-none absolute left-1/2 top-14 -translate-x-1/2 select-none font-serif text-[9rem] leading-none text-white/[0.04] sm:text-[13rem]">
          &ldquo;
        </span>
      </div>

      <div className="section-pad relative mx-auto max-w-6xl text-center">
        <motion.div style={{ y: y1 }}>
          <p className="mb-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-accent-300">
            <span aria-hidden className="h-px w-8 bg-accent-400/60" />
            Personal philosophy
            <span aria-hidden className="h-px w-8 bg-accent-400/60" />
          </p>
          <h2 className="font-display font-bold leading-[1.02] tracking-[-0.03em]">
            {WORDS.map((word, i) => (
              <span key={word + i} className="inline-block overflow-hidden pb-1 align-top">
                <motion.span
                  initial={{ y: reduced ? 0 : '105%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.7, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block px-2 text-[clamp(2.2rem,6vw,5rem)] ${
                    i >= 4 ? 'text-gradient-dark font-serif font-normal italic' : 'text-white'
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>
        </motion.div>

        <motion.ul style={{ y: y2 }} className="mt-14 flex flex-wrap justify-center gap-2.5">
          {PRINCIPLES.map((p, i) => (
            <motion.li
              key={p}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + 0.06 * i, duration: 0.5 }}
              className="glass-dark rounded-full px-5 py-2.5 text-sm text-white/75"
            >
              {p}
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mx-auto mt-12 max-w-md font-serif text-xl italic text-white/45"
        >
          "The future belongs to the people who build it."
        </motion.p>
      </div>
    </section>
  );
}
