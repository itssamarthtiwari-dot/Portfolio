import { lazy, Suspense, useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';
import SceneFallback from '@/components/three/SceneFallback';
import { scrollToSection } from '@/lib/navigation';
import { useIsTouch, usePrefersReducedMotion } from '@/lib/hooks';

const HeroScene = lazy(() => import('@/components/three/HeroScene'));

const EASE = [0.22, 1, 0.36, 1] as const;

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

const ROLES = ['AI ENTHUSIAST', 'BUILDER', 'STARTUP EXPLORER', 'FUTURE FOUNDER'];

const RIBBON = [
  'STATIC APEX — IN DEVELOPMENT',
  'LOCAL-FIRST AI',
  'BUILDING IN PUBLIC',
  'AI · TECHNOLOGY · ENTREPRENEURSHIP',
  'DESIGNING WHAT COMES NEXT',
];

function RibbonRow() {
  return (
    <div className="flex shrink-0 items-center gap-7 pr-7">
      {RIBBON.map((item) => (
        <span
          key={item}
          className="flex items-center gap-7 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.3em] text-white/55"
        >
          <span aria-hidden className="h-1 w-1 rotate-45 bg-teal-300/80" />
          {item}
        </span>
      ))}
    </div>
  );
}

function RoleRotator({ reduced }: { reduced: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % ROLES.length), 2800);
    return () => window.clearInterval(id);
  }, [reduced]);

  if (reduced) return <span>{ROLES[0]}</span>;
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <motion.span
        key={i}
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '-100%', opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="inline-block text-teal-300"
      >
        {ROLES[i]}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const isTouch = useIsTouch();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '12%']);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    setWebgl(hasWebGL());
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Introduction"
      data-nav-theme="dark"
      className="relative isolate overflow-hidden bg-ink-900 text-white"
    >
      {/* cinematic navy atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#04101F_0%,#081B33_42%,#0A2242_100%)]" />
        <div className="aurora-a absolute -left-[14%] -top-[26%] h-[760px] w-[760px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.34),transparent_64%)] blur-[80px]" />
        <div className="aurora-b absolute -right-[10%] top-[6%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(22,184,166,0.18),transparent_66%)] blur-[90px]" />
        <div className="absolute bottom-[-24%] left-[34%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(91,155,255,0.16),transparent_66%)] blur-[90px]" />
        <div
          className="dark-grid absolute inset-0 opacity-60"
          style={{
            maskImage: 'radial-gradient(ellipse at 60% 42%, black 0%, rgba(0,0,0,0.35) 55%, transparent 82%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 60% 42%, black 0%, rgba(0,0,0,0.35) 55%, transparent 82%)',
          }}
        />
        <div className="grain absolute inset-0 opacity-[0.14]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-400/40 to-transparent" />
      </div>

      <motion.div
        style={{ opacity: fade }}
        className="section-pad relative z-10 mx-auto grid w-full max-w-[110rem] items-center gap-14 pb-20 pt-28 sm:gap-16 min-[900px]:min-h-screen min-[900px]:grid-cols-[1.06fr_0.94fr] min-[900px]:gap-10 lg:pb-20 lg:pt-28"
      >
        {/* copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            className="flex flex-wrap items-center gap-x-4 gap-y-3"
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-400" />
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/75">
                Building in public
              </span>
            </span>
            <span aria-hidden className="hidden h-px w-10 bg-gradient-to-r from-white/25 to-transparent sm:block" />
            <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/55 sm:text-[10px] sm:tracking-[0.28em]">
              AI · Technology · Entrepreneurship
            </span>
          </motion.div>

          <h1 className="mt-8 font-display font-bold leading-[0.9] tracking-[-0.035em]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.16, ease: EASE }}
                className="block text-[clamp(2.7rem,6.9vw,5.4rem)]"
              >
                BUILDING
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-3">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: EASE }}
                className="block text-[clamp(2.7rem,6.9vw,5.4rem)]"
              >
                WHAT'S{' '}
                <span className="text-gradient-dark font-serif font-normal italic tracking-[-0.01em]">
                  next.
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: EASE }}
            className="mt-7 max-w-xl text-[15px] leading-[1.8] text-white/65 sm:text-lg"
          >
            I'm Samarth Tiwari — exploring AI, building technology, and documenting
            the journey of turning ambitious ideas into reality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.66, ease: EASE }}
            className="mt-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55"
          >
            <span className="h-1 w-1 rounded-full bg-teal-400" aria-hidden />
            <RoleRotator reduced={reduced} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.78, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              onClick={() => scrollToSection('projects', reduced)}
              ariaLabel="Explore my work"
            >
              Explore my work
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </MagneticButton>
            <MagneticButton
              variant="ghostLight"
              onClick={() => scrollToSection('contact', reduced)}
              ariaLabel="Let's connect"
            >
              Let's connect
            </MagneticButton>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            className="mt-12 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-7 sm:grid-cols-3"
          >
            {[
              ['Focus', 'AI & Technology'],
              ['Currently', 'STATIC APEX'],
              ['Approach', 'Build & document'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/45">{label}</dt>
                <dd className="mt-2 font-display text-sm font-medium text-white/85">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* interactive 3D centrepiece */}
        <motion.div
          style={{ y: sceneY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
          className="relative order-last mx-auto w-full max-w-[560px] min-[900px]:max-w-none"
        >
          <div className="relative h-[320px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(37,99,235,0.16),rgba(4,16,31,0.4)_62%)] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.85)] sm:h-[420px] min-[900px]:h-[480px] xl:h-[560px]">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="dark-grid absolute inset-0 opacity-30" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,rgba(22,184,166,0.16),transparent_55%)]" />
            </div>

            <div className="absolute inset-0" aria-hidden>
              {webgl !== false && (
                <Suspense fallback={<SceneFallback />}>
                  {webgl === null ? null : <HeroScene reducedMotion={reduced} />}
                </Suspense>
              )}
              {webgl === false && <SceneFallback />}
            </div>

            <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-teal-300" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/60">
                STATIC APEX
              </span>
            </div>
            <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
              <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45">
                In development
              </span>
              <span className="inline-flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.24em] text-white/40">
                <Sparkles size={11} className="text-teal-300" aria-hidden />
                {isTouch ? 'Touch to explore' : 'Move cursor'}
              </span>
            </div>

            {/* corner ticks */}
            {[
              'left-3 top-3 border-l border-t',
              'right-3 top-3 border-r border-t',
              'bottom-3 left-3 border-b border-l',
              'bottom-3 right-3 border-b border-r',
            ].map((pos) => (
              <span
                key={pos}
                aria-hidden
                className={`pointer-events-none absolute h-3 w-3 border-white/20 ${pos}`}
              />
            ))}
          </div>

          <div className="pointer-events-none absolute -left-3 bottom-20 hidden items-center gap-2 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1.5 backdrop-blur-md sm:flex min-[900px]:-left-6 min-[900px]:bottom-24">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/70">
              Local-first intelligence
            </span>
          </div>
        </motion.div>
      </motion.div>

      <div
        aria-hidden
        className="marquee relative z-10 overflow-hidden border-t border-white/10 bg-ink-950/55 backdrop-blur-md"
      >
        <div className="marquee-track flex w-max py-3.5">
          <RibbonRow />
          <RibbonRow />
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.4em] text-white/30 [writing-mode:vertical-rl]">
          Scroll to explore
        </span>
        <span className="h-16 w-px bg-gradient-to-b from-white/30 to-transparent" />
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('about', reduced)}
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="focus-ring absolute bottom-[4.75rem] right-7 z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/55 backdrop-blur-md transition-all duration-300 hover:border-teal-300/60 hover:text-white sm:flex"
      >
        <motion.span
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="block"
        >
          <ArrowDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
}
