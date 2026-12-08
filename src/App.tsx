import { useEffect, useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2,
  Layers3, Mail, Menu, Rocket, Sparkles, X,
} from 'lucide-react';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'What I do', href: '#exploring' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
];

const focus = [
  { icon: BrainCircuit, number: '01', title: 'Artificial intelligence', copy: 'Understanding how intelligent systems work — and how to make them genuinely useful.' },
  { icon: Code2, number: '02', title: 'Software & technology', copy: 'Learning the tools and foundations behind products, platforms and digital experiences.' },
  { icon: Rocket, number: '03', title: 'Entrepreneurship', copy: 'Exploring how ambitious ideas become focused products that solve real problems.' },
  { icon: Layers3, number: '04', title: 'Product building', copy: 'Connecting research, design and engineering into experiences people can use.' },
];

const projects = [
  { number: '01', name: 'STATIC APEX', type: 'Flagship project', description: 'A privacy-first personal AI system, designed around local control, useful assistance and a one-way gateway for world updates.', tags: ['AI systems', 'Privacy-first', 'In development'], tone: 'dark' },
  { number: '02', name: 'samarthtiwari.com', type: 'Personal platform', description: 'A home for the work, experiments, ideas and lessons that make up the journey.', tags: ['Design', 'Development', 'Personal brand'], tone: 'light' },
  { number: '03', name: 'Experiments & ideas', type: 'Ongoing exploration', description: 'Small prototypes, new tools and concepts that may grow into something bigger.', tags: ['Prototyping', 'Learning', 'Exploration'], tone: 'blue' },
];

const principles = ['Stay curious', 'Build with intention', 'Learn by doing', 'Solve real problems'];

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.28em] ${dark ? 'text-teal-200' : 'text-blue-700'}`}><span className={`h-px w-7 ${dark ? 'bg-teal-300/70' : 'bg-blue-600/60'}`} />{children}</p>;
}

function SectionTitle({ eyebrow, title, description, dark = false }: { eyebrow: string; title: ReactNode; description?: string; dark?: boolean }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={`font-display text-[clamp(2.4rem,5.5vw,5rem)] font-semibold leading-[.98] tracking-[-.065em] ${dark ? 'text-white' : 'text-[#102B49]'}`}>{title}</h2>
      {description && <p className={`mt-6 max-w-xl text-base leading-[1.8] sm:text-lg ${dark ? 'text-white/60' : 'text-[#102B49]/65'}`}>{description}</p>}
    </div>
  );
}

function BrandMark() {
  return (
    <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] border border-blue-900/10 bg-[#102B49] shadow-[0_8px_24px_-12px_rgba(16,43,73,.55)]">
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(91,224,203,.45),transparent_55%)]" />
      <span className="relative font-display text-xl font-bold tracking-[-.12em] text-white">S</span>
    </span>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    let active: HTMLElement | null = null;
    const move = (event: PointerEvent) => {
      const node = event.target instanceof Element ? event.target.closest<HTMLElement>('.group') : null;
      if (active && active !== node) active.classList.remove('cursor-spotlight');
      active = node;
      if (!active) return;
      const rect = active.getBoundingClientRect();
      active.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      active.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
      active.classList.add('cursor-spotlight');
    };
    const clear = () => { active?.classList.remove('cursor-spotlight'); active = null; };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', clear);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('blur', clear); clear(); };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-shell relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#FFFFFF_0%,#F4F8FF_48%,#EAF3FF_100%)] text-[#102B49]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <Cursor />
        <ScrollProgress />
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-[.22] portfolio-grain" />

        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-7 sm:pt-5">
          <div className="mx-auto flex h-[66px] max-w-[1240px] items-center justify-between rounded-full border border-white/70 bg-white/75 px-4 shadow-[0_12px_40px_-25px_rgba(16,43,73,.25)] backdrop-blur-2xl sm:px-6">
            <a href="#home" className="flex items-center gap-3" aria-label="Samarth Tiwari home">
              <BrandMark />
              <span className="font-display text-[14px] font-semibold tracking-[-.02em] sm:text-[15px]">Samarth Tiwari<span className="text-blue-600">.</span></span>
            </a>
            <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
              {NAV.map((item) => <a key={item.href} href={item.href} className="text-[12px] font-medium text-[#102B49]/65 transition-colors hover:text-blue-700">{item.label}</a>)}
            </nav>
            <div className="hidden md:block">
              <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-[#102B49] px-5 py-3 text-[11px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700" data-cursor-label="Say hello">Let's talk <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
            </div>
            <button type="button" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#102B49]/10 text-[#102B49] md:hidden">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
          {menuOpen && <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-2 max-w-[1240px] rounded-[24px] border border-white/80 bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden">
            {NAV.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block border-b border-[#102B49]/[.08] py-3 text-base font-medium">{item.label}</a>)}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#102B49] px-5 py-3 text-sm font-semibold text-white">Let's talk <ArrowUpRight size={15} /></a>
          </motion.nav>}
        </header>

        <main id="main-content" className="relative z-10">
          <section id="home" className="relative isolate flex min-h-[900px] items-center overflow-hidden px-5 pb-20 pt-36 sm:min-h-[850px] sm:px-8 lg:min-h-[100svh] lg:pt-32">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-[linear-gradient(125deg,#FFFFFF_0%,#F4F8FF_56%,#E7F1FF_100%)]" />
              <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(53,106,230,.16),transparent_68%)] blur-2xl" />
              <div className="absolute -right-24 top-32 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(53,106,230,.13),transparent_68%)] blur-3xl" />
              <div className="absolute inset-0 opacity-[.18] hero-grid" />
            </div>
            <div className="relative mx-auto grid w-full max-w-[1160px] items-center gap-14 lg:grid-cols-[1.04fr_.96fr] lg:gap-16">
              <div className="relative z-10">
                <Reveal>
                  <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-blue-900/10 bg-white/70 px-4 py-2.5 text-[10px] font-semibold tracking-[.08em] text-[#102B49]/70 shadow-sm backdrop-blur-xl">
                    <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500/60" /><span className="relative h-2 w-2 rounded-full bg-teal-500" /></span>
                    CURIOUS MIND · BUILDER IN PROGRESS
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <h1 className="max-w-[760px] font-display text-[clamp(3.5rem,7.4vw,7rem)] font-semibold leading-[.91] tracking-[-.075em] text-[#102B49]">Ideas are easy.<br /><span className="text-transparent bg-clip-text bg-[linear-gradient(100deg,#2865B9_5%,#2E9F9B_88%)]">Building is everything.</span></h1>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="mt-7 max-w-[570px] text-[clamp(1rem,1.4vw,1.2rem)] leading-[1.8] text-[#102B49]/65">I'm Samarth — exploring AI, technology and entrepreneurship, and turning what I learn into real projects, experiments and products.</p>
                </Reveal>
                <Reveal delay={0.24}>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <a href="#work" className="group inline-flex items-center gap-3 rounded-full bg-[#102B49] px-6 py-4 text-xs font-semibold text-white shadow-[0_14px_30px_-16px_rgba(16,43,73,.6)] transition-all hover:-translate-y-1 hover:bg-blue-700" data-cursor-label="Explore work">Explore my work <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></a>
                    <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-[#102B49]/15 bg-white/55 px-6 py-4 text-xs font-semibold text-[#102B49] transition-all hover:-translate-y-1 hover:border-teal-500/50 hover:bg-white">More about me <ArrowDown size={14} /></a>
                  </div>
                </Reveal>
                <Reveal delay={0.32}>
                  <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-[#102B49]/10 pt-7">
                    <div><p className="font-display text-2xl font-semibold tracking-tight">01</p><p className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-[#102B49]/45">Flagship project</p></div>
                    <span className="hidden h-9 w-px bg-[#102B49]/10 sm:block" />
                    <div><p className="font-display text-2xl font-semibold tracking-tight">04</p><p className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-[#102B49]/45">Core interests</p></div>
                    <span className="hidden h-9 w-px bg-[#102B49]/10 sm:block" />
                    <div><p className="font-display text-sm font-semibold tracking-wide">Always learning</p><p className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-[#102B49]/45">Sharing the process</p></div>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.18} className="relative mx-auto w-full max-w-[520px]">
                <div className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle,rgba(51,167,164,.19),transparent_68%)] blur-2xl" />
                <div className="relative overflow-hidden rounded-[34px] border border-white/90 bg-white/60 p-4 shadow-[0_38px_100px_-48px_rgba(16,43,73,.35)] backdrop-blur-2xl sm:p-6">
                  <div className="flex items-center justify-between px-1 pb-4">
                    <span className="text-[9px] font-bold uppercase tracking-[.24em] text-[#102B49]/45">PERSONAL PORTFOLIO / 001</span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal-600/15 bg-teal-50/80 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.14em] text-teal-800"><span className="h-1.5 w-1.5 rounded-full bg-teal-500" /> In progress</span>
                  </div>
                  <div className="relative flex aspect-[1.03/1] items-center justify-center overflow-hidden rounded-[26px] border border-white bg-[radial-gradient(ellipse_at_50%_42%,#E1F5F1_0%,#DCEBFA_48%,#F7FAFC_78%)]">
                    <div className="absolute h-[82%] aspect-square rounded-full border border-blue-700/15" />
                    <div className="absolute h-[68%] aspect-square rotate-[-28deg] rounded-[40%] border border-teal-600/20" />
                    <div className="absolute h-[53%] aspect-square rounded-full border border-white/90 shadow-[0_0_70px_rgba(46,159,155,.18),inset_0_0_35px_rgba(255,255,255,.9)]" />
                    <div className="absolute h-[38%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,.95),rgba(68,157,186,.22)_45%,rgba(39,91,158,.08)_70%)] blur-[1px]" />
                    <span className="relative select-none font-display text-[clamp(13rem,26vw,19rem)] font-semibold leading-none tracking-[-.16em] text-transparent bg-clip-text bg-[linear-gradient(145deg,#173B64_8%,#2865B9_48%,#38B8A8_88%)] drop-shadow-[0_15px_24px_rgba(34,101,150,.18)]">S</span>
                    <span className="absolute bottom-4 right-4 rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[.2em] text-[#102B49]/55 backdrop-blur-md">Samarth Tiwari</span>
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-4 px-1 pt-5">
                    <div><p className="text-[9px] font-bold uppercase tracking-[.23em] text-blue-700">Currently building</p><p className="mt-1 font-display text-2xl font-semibold tracking-[-.05em]">STATIC APEX</p><p className="mt-1 text-xs text-[#102B49]/55">A privacy-first personal AI system.</p></div>
                    <span className="rounded-full border border-[#102B49]/10 bg-white/65 px-3 py-2 text-[8px] font-semibold uppercase tracking-[.16em] text-[#102B49]/55">AI · Software · Ideas</span>
                  </div>
                </div>
                <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:block"><p className="text-[8px] font-bold uppercase tracking-[.22em] text-[#102B49]/45">Approach</p><p className="mt-1 text-xs font-semibold text-[#102B49]">Learn → Build → Improve</p></div>
                <div className="absolute -right-4 top-24 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/80 text-teal-600 shadow-lg backdrop-blur-xl sm:flex"><Sparkles size={21} /></div>
              </Reveal>
            </div>
          </section>

          <section id="exploring" className="px-5 py-24 sm:px-8 sm:py-32">
            <div className="mx-auto max-w-[1160px]">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <SectionTitle eyebrow="What I'm up to" title={<>Learning out loud.<br /><span className="font-serif font-normal italic text-blue-700">Building as I go.</span></>} description="A few of the directions I'm exploring right now — each one feeds into the next." />
                <p className="max-w-[220px] border-l border-[#102B49]/15 pl-5 text-xs leading-[1.8] text-[#102B49]/55">The focus is on progress, practical learning and turning ideas into something tangible.</p>
              </div>
              <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {focus.map((item, i) => {
                  const Icon = item.icon;
                  return <Reveal key={item.number} delay={i * .06} className="group relative min-h-[245px] overflow-hidden rounded-[24px] border border-[#102B49]/[.08] bg-white/75 p-6 shadow-[0_14px_45px_-34px_rgba(16,43,73,.24)] transition-all duration-500 hover:-translate-y-2 hover:border-teal-500/30 hover:shadow-[0_28px_65px_-38px_rgba(32,131,140,.32)]">
                    <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(53,106,230,.12),transparent_68%)] transition-transform duration-700 group-hover:scale-150" />
                    <div className="relative flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-blue-800/10 bg-[#EFF5FB] text-blue-700"><Icon size={19} strokeWidth={1.7} /></span><span className="font-serif text-xl italic text-[#102B49]/25">{item.number}</span></div>
                    <h3 className="relative mt-8 font-display text-lg font-semibold tracking-[-.03em]">{item.title}</h3>
                    <p className="relative mt-3 text-sm leading-[1.75] text-[#102B49]/58">{item.copy}</p>
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-600 to-teal-400 transition-all duration-500 group-hover:w-full" />
                  </Reveal>;
                })}
              </div>
            </div>
          </section>

          <section aria-label="Areas of interest" className="overflow-hidden border-y border-[#102B49]/[.06] bg-[#245AA6] py-5 text-white">
            <div className="explore-marquee relative mx-auto max-w-[1160px] overflow-hidden px-5 sm:px-8" aria-label="Currently exploring">
              <div className="explore-marquee-track flex w-max items-center gap-10 text-[10px] font-bold uppercase tracking-[.22em] text-white/80">
                {[0, 1].map((copy) => <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-10 pr-10">
                  <span className="text-white">Currently exploring</span>
                  {['Artificial intelligence', 'Product design', 'Software', 'Entrepreneurship', 'Creative technology'].map((item) => <span key={item} className="inline-flex items-center gap-2 whitespace-nowrap"><span className="h-1 w-1 rounded-full bg-white/80" />{item}</span>)}
                </div>)}
              </div>
            </div>
          </section>

          <section id="work" className="px-5 py-24 sm:px-8 sm:py-32">
            <div className="mx-auto max-w-[1160px]">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <SectionTitle eyebrow="Selected work" title={<>Ideas becoming<br /><span className="font-serif font-normal italic text-blue-700">real projects.</span></>} description="A look at the projects and experiments I'm putting time into. Some are still early — and I'll keep the progress honest." />
                <span className="hidden text-[10px] font-bold uppercase tracking-[.22em] text-[#102B49]/40 lg:block">01 — 03 / Projects</span>
              </div>
              <div className="mt-14 grid gap-5 lg:grid-cols-2">
                {projects.map((project, i) => <Reveal key={project.number} delay={i * .08} className={`group relative overflow-hidden rounded-[28px] border border-[#102B49]/[.08] ${i === 0 ? 'lg:col-span-2' : ''} ${project.tone === 'dark' ? 'bg-[#102B49] text-white' : project.tone === 'blue' ? 'bg-[#EAF2FF] text-[#102B49]' : 'bg-white text-[#102B49]'}`}>
                  <div className={`grid ${i === 0 ? 'lg:grid-cols-[.95fr_1.05fr]' : ''}`}>
                    <div className={`relative flex min-h-[250px] items-center justify-center overflow-hidden ${i === 0 ? 'lg:min-h-[390px]' : 'h-[220px]'} ${project.tone === 'dark' ? 'bg-[radial-gradient(circle_at_50%_45%,rgba(48,163,168,.28),transparent_55%),linear-gradient(145deg,#173B64,#0C2038)]' : project.tone === 'blue' ? 'bg-[linear-gradient(145deg,#D9ECF4,#E9F4F6)]' : 'bg-[linear-gradient(145deg,#EEF4FA,#DCEBFA)]'}`}>
                      <div className="absolute h-[76%] aspect-square rounded-full border border-white/30" />
                      <div className="absolute h-[60%] aspect-square rotate-[-28deg] rounded-[38%] border border-teal-500/30" />
                      <div className="absolute h-[43%] aspect-square rounded-full border border-white/50 shadow-[0_0_55px_rgba(49,174,164,.16)]" />
                      <span className={`relative font-display text-[clamp(7rem,18vw,13rem)] font-semibold leading-none tracking-[-.15em] ${project.tone === 'dark' ? 'text-white/90' : 'text-[#2865B9]/80'}`}>{project.number}</span>
                      <span className={`absolute left-5 top-5 rounded-full border px-3 py-1.5 text-[8px] font-bold uppercase tracking-[.18em] ${project.tone === 'dark' ? 'border-white/20 bg-white/10 text-white/65' : 'border-[#102B49]/10 bg-white/60 text-[#102B49]/55'}`}>{project.type}</span>
                    </div>
                    <div className="flex flex-col p-7 sm:p-9">
                      <div className="flex items-start justify-between gap-4"><h3 className="font-display text-2xl font-semibold tracking-[-.045em] sm:text-3xl">{project.name}</h3><ArrowUpRight size={20} className={project.tone === 'dark' ? 'text-teal-200/70' : 'text-blue-700/55'} /></div>
                      <p className={`mt-4 max-w-xl text-sm leading-[1.85] ${project.tone === 'dark' ? 'text-white/60' : 'text-[#102B49]/60'}`}>{project.description}</p>
                      <div className="mt-7 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className={`rounded-full border px-3 py-1.5 text-[9px] font-semibold tracking-wide ${project.tone === 'dark' ? 'border-white/15 bg-white/[.06] text-white/65' : 'border-[#102B49]/10 bg-white/55 text-[#102B49]/60'}`}>{tag}</span>)}</div>
                      <div className={`mt-auto flex items-center justify-between border-t pt-5 ${project.tone === 'dark' ? 'border-white/15' : 'border-[#102B49]/10'}`}><span className={`text-[9px] font-bold uppercase tracking-[.2em] ${project.tone === 'dark' ? 'text-teal-200' : 'text-blue-700'}`}>{project.number === '01' ? 'In development' : project.number === '02' ? 'Live website' : 'Ongoing'}</span><span className={`font-serif text-lg italic ${project.tone === 'dark' ? 'text-white/25' : 'text-[#102B49]/25'}`}>0{i + 1}</span></div>
                    </div>
                  </div>
                </Reveal>)}
              </div>
            </div>
          </section>

          <section id="about" className="border-y border-[#102B49]/[.06] bg-white/65 px-5 py-24 sm:px-8 sm:py-32">
            <div className="mx-auto grid max-w-[1160px] items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
              <Reveal>
                <SectionTitle eyebrow="A little about me" title={<>Still early.<br /><span className="font-serif font-normal italic text-blue-700">All in on learning.</span></>} />
                <p className="mt-7 max-w-[610px] text-base leading-[1.9] text-[#102B49]/65">I'm interested in how technology changes the way people think, work and create. I like exploring big ideas, understanding how things work and then trying to build something from what I've learned.</p>
                <p className="mt-5 max-w-[610px] text-base leading-[1.9] text-[#102B49]/65">This site is a record of that process: the projects I'm working on, the skills I'm developing, the questions I'm asking and the lessons I pick up along the way. I'm not here to pretend the journey is finished. I'm here to do the work.</p>
                <a href="#journey" className="group mt-8 inline-flex items-center gap-2 border-b border-teal-500/50 pb-2 text-xs font-bold text-[#102B49] transition-colors hover:text-blue-700">A little more of the journey <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
              </Reveal>
              <Reveal delay={0.12} className="relative">
                <div className="relative overflow-hidden rounded-[30px] border border-white bg-[linear-gradient(145deg,#DCEBFA,#E3F5F0_65%,#F5F9FC)] p-7 shadow-[0_35px_90px_-50px_rgba(16,43,73,.25)] sm:p-10">
                  <div className="absolute inset-0 opacity-50 hero-grid" />
                  <div className="relative flex aspect-[1.1/1] items-center justify-center overflow-hidden rounded-[22px] border border-white/80 bg-white/35">
                    <div className="absolute h-[86%] aspect-square rounded-full border border-blue-700/15" />
                    <div className="absolute h-[65%] aspect-square rotate-[-35deg] rounded-[40%] border border-teal-600/20" />
                    <div className="absolute h-[42%] aspect-square rounded-full border border-white shadow-[0_0_55px_rgba(43,154,156,.18)]" />
                    <span className="relative font-display text-[clamp(11rem,24vw,16rem)] font-semibold leading-none tracking-[-.16em] text-transparent bg-clip-text bg-[linear-gradient(145deg,#173B64,#2865B9_50%,#35B7A4)]">S</span>
                  </div>
                  <div className="relative mt-6 flex items-end justify-between gap-4"><div><p className="text-[9px] font-bold uppercase tracking-[.22em] text-blue-700">The approach</p><p className="mt-1 font-display text-2xl font-semibold tracking-[-.04em]">Learn. Make. Refine.</p></div><span className="font-serif text-3xl italic text-teal-700/55">01</span></div>
                </div>
                <span className="absolute -bottom-4 -right-3 rounded-full border border-white bg-white px-5 py-3 text-[9px] font-bold uppercase tracking-[.18em] text-[#102B49]/55 shadow-lg">Curiosity in motion</span>
              </Reveal>
            </div>
          </section>

          <section className="px-5 py-24 sm:px-8 sm:py-32">
            <div className="mx-auto max-w-[1160px]">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <SectionTitle eyebrow="The process" title={<>Different ideas.<br /><span className="font-serif font-normal italic text-blue-700">One direction.</span></>} description="A few snapshots of the things that keep me curious — from systems and interfaces to the bigger picture." />
                <span className="hidden text-[10px] font-bold uppercase tracking-[.2em] text-[#102B49]/40 md:block">Research · Design · Build</span>
              </div>
              <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Reveal className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#102B49] p-7 text-white">
                  <div className="absolute inset-0 opacity-35 hero-grid" /><div className="absolute -right-12 -top-12 h-52 w-52 rounded-full border border-teal-200/20" /><div className="absolute -right-2 top-0 h-40 w-40 rounded-full border border-white/10" />
                  <div className="relative flex items-center justify-between"><BrainCircuit size={22} className="text-teal-200" /><span className="text-[9px] font-bold uppercase tracking-[.2em] text-white/40">01 / Systems</span></div>
                  <div className="relative"><p className="font-display text-3xl font-semibold tracking-[-.05em]">Think in systems.</p><p className="mt-2 max-w-xs text-sm leading-relaxed text-white/55">Understand the moving parts before trying to improve the whole.</p></div>
                </Reveal>
                <Reveal delay={.07} className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#102B49]/10 bg-[#E5F0F7] p-7">
                  <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(53,106,230,.14),transparent_70%)]" />
                  <div className="relative flex items-center justify-between"><Layers3 size={22} className="text-blue-700" /><span className="text-[9px] font-bold uppercase tracking-[.2em] text-[#102B49]/40">02 / Design</span></div>
                  <div className="relative"><p className="font-display text-3xl font-semibold tracking-[-.05em]">Sweat the details.</p><p className="mt-2 max-w-xs text-sm leading-relaxed text-[#102B49]/60">The smallest decisions shape how a product feels to use.</p></div>
                </Reveal>
                <Reveal delay={.14} className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#102B49]/10 bg-white p-7 sm:col-span-2 lg:col-span-1">
                  <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(53,106,230,.12),transparent_70%)]" />
                  <div className="relative flex items-center justify-between"><Rocket size={22} className="text-teal-700" /><span className="text-[9px] font-bold uppercase tracking-[.2em] text-[#102B49]/40">03 / Execution</span></div>
                  <div className="relative"><p className="font-display text-3xl font-semibold tracking-[-.05em]">Make it real.</p><p className="mt-2 max-w-xs text-sm leading-relaxed text-[#102B49]/60">A working experiment teaches more than an idea left on paper.</p></div>
                </Reveal>
              </div>
            </div>
          </section>

          <section id="journey" className="relative overflow-hidden bg-[#102B49] px-5 py-24 text-white sm:px-8 sm:py-32">
            <div aria-hidden className="absolute inset-0 opacity-30 hero-grid" />
            <div aria-hidden className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(49,176,164,.18),transparent_68%)] blur-3xl" />
            <div className="relative mx-auto grid max-w-[1160px] gap-14 lg:grid-cols-[.85fr_1.15fr]">
              <Reveal className="lg:sticky lg:top-32 lg:self-start">
                <SectionTitle dark eyebrow="The journey" title={<>The beginning<br />of something <span className="font-serif font-normal italic text-teal-200">bigger.</span></>} description="I'm building skills, testing ideas and documenting the process. The milestones ahead matter — but so does everything I'm learning on the way." />
                <div className="mt-9 flex flex-wrap gap-2">{principles.map((item) => <span key={item} className="rounded-full border border-white/15 bg-white/[.06] px-4 py-2 text-[10px] font-medium text-white/65">{item}</span>)}</div>
              </Reveal>
              <div className="space-y-4">
                {[
                  ['01', 'Explore', 'Build a strong foundation by learning how technology, software and AI fit together.'],
                  ['02', 'Experiment', 'Try ideas, make prototypes, learn from what works and improve what does not.'],
                  ['03', 'Create', 'Turn the most promising ideas into useful projects and products.'],
                  ['04', 'Grow', 'Keep learning, share the journey and take on bigger challenges over time.'],
                ].map(([number, title, copy], i) => <Reveal key={number} delay={i * .06} className="group rounded-[22px] border border-white/10 bg-white/[.045] p-6 transition-all duration-300 hover:border-teal-200/35 hover:bg-white/[.075] sm:p-7">
                  <div className="flex items-center gap-4"><span className="font-serif text-xl italic text-teal-200/70">{number}</span><span className="h-px flex-1 bg-white/10" /><span className="text-[9px] font-bold uppercase tracking-[.2em] text-white/35">In progress</span></div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-.04em]">{title}</h3><p className="mt-2 max-w-lg text-sm leading-[1.8] text-white/55">{copy}</p>
                </Reveal>)}
              </div>
            </div>
          </section>

          <section className="px-5 py-24 sm:px-8 sm:py-32">
            <div className="mx-auto max-w-[1000px] text-center">
              <Reveal>
                <Eyebrow>Personal philosophy</Eyebrow>
                <h2 className="font-display text-[clamp(2.8rem,7vw,6.2rem)] font-semibold leading-[.98] tracking-[-.07em] text-[#102B49]">Think big.<br /><span className="font-serif font-normal italic text-transparent bg-clip-text bg-[linear-gradient(100deg,#2865B9,#2E9F9B)]">Start building.</span></h2>
                <p className="mx-auto mt-7 max-w-xl text-base leading-[1.85] text-[#102B49]/60">The goal is not to have everything figured out. It's to stay curious, do the work and keep making the next version better.</p>
              </Reveal>
            </div>
          </section>

          <section id="contact" className="px-5 pb-20 sm:px-8 sm:pb-28">
            <div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[32px] bg-[#102B49] px-6 py-16 text-center text-white shadow-[0_40px_100px_-48px_rgba(16,43,73,.55)] sm:px-12 sm:py-24">
              <div aria-hidden className="absolute inset-0 opacity-35 hero-grid" />
              <div aria-hidden className="absolute -right-20 -top-32 h-[430px] w-[430px] rounded-full bg-[radial-gradient(circle,rgba(47,183,167,.26),transparent_68%)] blur-3xl" />
              <div className="relative mx-auto max-w-3xl">
                <Reveal>
                  <Eyebrow dark>Get in touch</Eyebrow>
                  <h2 className="font-display text-[clamp(2.7rem,6vw,5.5rem)] font-semibold leading-[.98] tracking-[-.065em]">Have an idea?<br /><span className="font-serif font-normal italic text-teal-200">Let's make it real.</span></h2>
                  <p className="mx-auto mt-6 max-w-lg text-sm leading-[1.85] text-white/60">If you'd like to connect, share an idea or talk about something I'm building, I'd be glad to hear from you.</p>
                  <a href="mailto:getsamarthtiwari@gmail.com" className="group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-xs font-bold text-[#102B49] transition-all hover:-translate-y-1 hover:bg-teal-100" data-cursor-label="Write an email"><Mail size={15} /> Get in touch <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
                </Reveal>
              </div>
            </div>
          </section>
        </main>

        <footer className="relative overflow-hidden bg-[#0B2038] px-5 pb-8 pt-14 text-white sm:px-8">
          <div aria-hidden className="absolute inset-0 opacity-20 hero-grid" />
          <div className="relative mx-auto max-w-[1160px]">
            <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.2fr_.8fr]">
              <div><a href="#home" className="inline-flex items-center gap-3"><BrandMark /><span className="font-display text-lg font-semibold">Samarth Tiwari<span className="text-teal-300">.</span></span></a><p className="mt-5 max-w-sm text-sm leading-[1.8] text-white/50">Exploring what's possible. Building what comes next. Sharing the process along the way.</p></div>
              <div className="grid grid-cols-2 gap-8"><div><p className="text-[9px] font-bold uppercase tracking-[.24em] text-teal-200">Explore</p><div className="mt-5 flex flex-col gap-3">{NAV.map((item) => <a key={item.href} href={item.href} className="w-fit text-sm text-white/55 transition-colors hover:text-white">{item.label}</a>)}</div></div><div><p className="text-[9px] font-bold uppercase tracking-[.24em] text-teal-200">Connect</p><div className="mt-5 flex flex-col gap-3"><a href="mailto:getsamarthtiwari@gmail.com" className="w-fit text-sm text-white/55 transition-colors hover:text-white">Email</a><a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 text-sm text-white/55 transition-colors hover:text-white">YouTube <ArrowUpRight size={13} /></a></div></div></div>
            </div>
            <div className="flex flex-col justify-between gap-3 pt-6 text-[10px] font-medium uppercase tracking-[.18em] text-white/35 sm:flex-row"><span>© {new Date().getFullYear()} Samarth Tiwari</span><a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-white">Back to top <ArrowUpRight size={12} /></a><span>Designed to keep evolving.</span></div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
