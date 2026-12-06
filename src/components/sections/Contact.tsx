import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT } from '@/lib/data';
import { copyText } from '@/lib/clipboard';
import MagneticButton from '@/components/ui/MagneticButton';
import SectionHeading from '@/components/ui/SectionHeading';

const SOCIAL_ICONS: Record<string, typeof Github> = {
  LinkedIn: Linkedin,
  YouTube: Youtube,
  GitHub: Github,
};

export default function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copyEmail = async () => {
    const ok = await copyText(CONTACT.email);
    setCopyState(ok ? 'copied' : 'failed');
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), 2400);
  };

  return (
    <section id="contact" aria-label="Contact" className="section-pad relative mx-auto max-w-[110rem] py-24 sm:py-32">
      <div
        data-nav-theme="dark"
        className="relative overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-16 text-center text-white shadow-[0_50px_120px_-50px_rgba(8,27,51,0.7)] sm:px-12 sm:py-24"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#081B33,#04101F_70%)]" />
          <div className="absolute -left-20 -top-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.32),transparent_66%)] blur-3xl" />
          <div className="absolute -bottom-28 -right-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(22,184,166,0.22),transparent_66%)] blur-3xl" />
          <div className="dark-grid absolute inset-0 opacity-30" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-400/60 to-transparent" />
          <div className="absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full border border-white/[0.06]" />
          <div className="absolute -right-10 -top-10 h-[220px] w-[220px] rounded-full border border-white/[0.05]" />
          <div className="absolute -bottom-20 -left-16 h-[300px] w-[300px] rounded-full border border-teal-300/[0.07]" />
        </div>

        <div className="relative mx-auto max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-400" />
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-white/70">
              Open to ideas
            </span>
          </motion.span>

          <SectionHeading
            align="center"
            tone="dark"
            kicker="Contact"
            index="05"
            title={
              <>
                HAVE AN IDEA?
                <br />
                LET'S BUILD{' '}
                <span className="text-gradient-dark font-serif font-normal italic">something.</span>
              </>
            }
          >
            <p>
              I'm always interested in exploring ambitious ideas, technology and
              opportunities to create something meaningful.
            </p>
          </SectionHeading>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10"
          >
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <MagneticButton href={`mailto:${CONTACT.email}`} ariaLabel={`Email me at ${CONTACT.email}`}>
                <Mail size={16} aria-hidden />
                Email me
              </MagneticButton>
              <MagneticButton variant="ghostLight" onClick={copyEmail}>
                {copyState === 'copied' ? (
                  <Check size={15} className="text-teal-300" aria-hidden />
                ) : (
                  <Copy size={15} aria-hidden />
                )}
                {copyState === 'copied' ? 'Copied' : 'Copy email'}
              </MagneticButton>
            </div>
            <p
              aria-live="polite"
              className="mt-5 text-[10px] font-medium uppercase tracking-[0.22em] text-white/50"
            >
              {copyState === 'copied'
                ? 'Copied to clipboard'
                : copyState === 'failed'
                  ? `Couldn't copy — email ${CONTACT.email}`
                  : CONTACT.email}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-14 border-t border-white/10 pt-10"
          >
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">
              Find me online
            </p>
            <ul className="flex flex-wrap justify-center gap-2.5">
              {CONTACT.links.map((link) => {
                const Icon = SOCIAL_ICONS[link.label];
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="focus-ring group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm text-white/75 transition-all duration-300 hover:border-teal-300/50 hover:bg-white/10 hover:text-white"
                    >
                      {Icon && (
                        <Icon
                          size={14}
                          className="text-white/45 transition-colors group-hover:text-teal-300"
                          aria-hidden
                        />
                      )}
                      {link.label}
                      <ArrowUpRight
                        size={14}
                        className="text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300"
                        aria-hidden
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
