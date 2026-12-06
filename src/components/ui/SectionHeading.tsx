import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SectionHeading({
  kicker,
  index,
  title,
  children,
  align = 'left',
  tone = 'light',
}: {
  kicker: string;
  index?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
}) {
  const centered = align === 'center';
  const dark = tone === 'dark';

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <motion.div
        initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`mb-6 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
      >
        {index && (
          <span
            aria-hidden
            className={`font-mono text-[10px] font-medium tabular-nums tracking-[0.16em] ${
              dark ? 'text-accent-300/80' : 'text-accent-500/80'
            }`}
          >
            {index}
          </span>
        )}
        <span
          aria-hidden
          className={`h-px w-8 bg-gradient-to-r from-transparent ${
            dark ? 'to-accent-300/90' : 'to-accent-500/90'
          }`}
        />
        <p className={dark ? 'eyebrow-dark' : 'eyebrow'}>{kicker}</p>
        <span
          aria-hidden
          className={`h-px w-8 bg-gradient-to-r ${
            dark ? 'from-white/25' : 'from-ink-900/20'
          } to-transparent`}
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
        className={`font-display text-[clamp(2.1rem,4.4vw,3.9rem)] font-bold leading-[1.03] tracking-[-0.025em] ${
          dark ? 'text-white' : 'text-ink-900'
        }`}
      >
        {title}
      </motion.h2>

      {children && (
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
          className={`mt-6 text-base leading-[1.75] sm:text-lg ${
            dark ? 'text-white/65' : 'text-slate'
          } ${centered ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
