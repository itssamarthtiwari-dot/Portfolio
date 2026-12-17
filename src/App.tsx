import { useEffect, useState, type ReactNode } from 'react';
import { MotionConfig, motion, useScroll } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  BrainCircuit,
  Code2,
  Compass,
  Mail,
  Menu,
  Sparkles,
  Youtube,
  Download,
  X,
} from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';

const EMAIL = 'getsamarthtiwari@gmail.com';
const YOUTUBE_URL = 'https://www.youtube.com/@itssamarthtiwari';

const navigation = [
  { label: 'Projects', href: '/projects' },
  { label: 'Static Apex', href: '/static-apex' },
  { label: 'About', href: '/about' },
  { label: 'Thoughts', href: '/thoughts' },
  { label: 'Contact', href: '/#contact' },
];

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: 'blur(7px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={"mb-4 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.2em] " + (light ? "text-[#d7efff]" : "text-[#438fc9]")}>
      <span className="h-1.5 w-1.5 rounded-full bg-[#65a9d9]" />
      {children}
    </p>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[#438fc9]" style={{ scaleX: scrollYProgress }} />;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border border-white/85 bg-white/85 px-5 shadow-[0_10px_35px_-24px_rgba(28,73,111,.28)] backdrop-blur-xl sm:px-7"
      >
        <a
          href="/"
          onClick={() => setMenuOpen(false)}
          aria-label="Samarth Tiwari home"
          className="flex items-center gap-3 rounded-xl font-display text-sm font-bold tracking-[-.04em] text-[#173b5b]"
        >
          <BrandMark tileClassName="h-10 w-10 rounded-xl" />
          <span>Samarth Tiwari<span className="text-[#438fc9]">.</span></span>
        </a>

        <div className="hidden items-center gap-2 rounded-xl border border-[#dceaf5] bg-[#f7fbff]/80 p-1 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={item.label === 'Contact'
                ? 'rounded-lg bg-[#244d70] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#286b9f]'
                : 'rounded-lg px-4 py-2.5 text-xs font-semibold text-[#617b91] transition hover:bg-white hover:text-[#286b9f]'}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-[#d8e8f5] text-[#244d6d] md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-[#e8f0f7] px-2 py-3.5 text-sm font-medium text-[#355873] last:border-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="scroll-mt-28 relative isolate flex min-h-[min(760px,100svh)] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_38%,rgba(173,218,248,.48),transparent_38%),linear-gradient(125deg,#fff_0%,#f5faff_48%,#e8f5ff_100%)]" />
      <div aria-hidden className="absolute -right-28 top-28 -z-10 h-80 w-80 rounded-full border border-[#9cc9e8]/25 hero-orbit" />
      <div aria-hidden className="pointer-events-none absolute left-[42%] top-[18%] -z-10 h-2 w-2 rounded-full bg-[#78bce8] shadow-[0_0_24px_8px_rgba(120,188,232,.28)] hero-spark" />
      <motion.div aria-hidden className="pointer-events-none absolute -right-24 top-28 -z-10 h-80 w-80 rounded-full bg-[#a9d9f7]/25 blur-3xl" animate={{ x: [0, -34, 0], y: [0, 28, 0], scale: [1, 1.12, 1] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div aria-hidden className="pointer-events-none absolute bottom-8 left-[8%] -z-10 h-40 w-40 rounded-full bg-[#d7edfc]/70 blur-3xl" animate={{ x: [0, 26, 0], y: [0, -18, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div>
          <Reveal><Eyebrow>AI builder · Software · Intelligent experiences</Eyebrow></Reveal>
          <Reveal delay={0.04}>
            <h1 className="max-w-[720px] font-display text-[clamp(3.5rem,8vw,6.8rem)] font-semibold leading-[.94] tracking-[-.085em] text-[#173b5b]">
              Ideas into
              <br />
              <span className="text-[#438fc9]">intelligent systems.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.09}>
            <p className="mt-7 max-w-[560px] text-base leading-[1.9] text-[#587187] sm:text-lg">
              I’m Samarth Tiwari. I turn ideas about AI and software into clear interfaces, useful workflows and experiments you can actually explore. I’m interested in the space between what technology can do and what people need it to do: less friction, better decisions and tools that feel understandable from the first interaction.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-15px_rgba(36,77,112,.55)] transition hover:-translate-y-0.5 hover:bg-[#286b9f]">
                Explore the work <ArrowRight size={15} />
              </a>
              <a href="/about" className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:bg-white">
                About Samarth <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.19}>
            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#b7d5eb]/70 pt-5 text-[11px] font-semibold text-[#6b8499]">
              <span>Applied AI</span>
              <span>Intelligent automation</span>
              <span>Product experiences</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto w-full max-w-[390px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(145deg,rgba(255,255,255,.96),rgba(220,239,253,.94))] p-7 shadow-[0_30px_80px_-52px_rgba(34,91,137,.38)] sm:p-9">
            <div aria-hidden className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-[#83b8df]/35" />
            <div className="relative flex items-center justify-between border-b border-[#b9d7ec]/70 pb-5">
              <span className="text-[10px] font-bold uppercase tracking-[.18em] text-[#6686a0]">Builder’s desk</span>
              <Sparkles size={16} className="text-[#438fc9]" />
            </div>
            <div className="relative flex min-h-[245px] flex-col justify-center py-8">
              <div aria-label="ST monogram" className="font-display text-[clamp(8rem,19vw,10rem)] font-semibold leading-[.78] tracking-[-.13em] text-[#397fb4]">
                S<span className="text-[#9bcbed]">T.</span>
              </div>
              <p className="mt-7 max-w-[245px] text-sm leading-6 text-[#58758d]">
                Good ideas deserve more than a good-looking demo. They deserve a thoughtful experience.
              </p>
            </div>
            <div className="relative flex items-center justify-between border-t border-[#b9d7ec]/70 pt-5 text-[10px] font-semibold text-[#6686a0]">
              <span>Think</span><span>Build</span><span>Refine</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FOCUS = [
  { icon: BrainCircuit, title: 'Applied AI', description: 'Exploring assistants that understand the task, keep useful context and make their next action easy to inspect.' },
  { icon: Code2, title: 'Software & systems', description: 'Connecting interface, application logic and automation so the whole experience feels deliberate—not like separate features stitched together.' },
  { icon: Compass, title: 'Product experience', description: 'Making capable technology feel simple through strong visual hierarchy, responsive feedback and motion that helps explain what is happening.' },
];

function FocusSection() {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Where ideas take shape</Eyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">The work behind the ideas<span className="text-[#438fc9]">.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6b8499]">Three connected lenses guide the work: capable technology, dependable systems and an experience that makes both easy to understand.</p>
          </div>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-3">
          {FOCUS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <motion.article whileHover={{ y: -7, scale: 1.015 }} transition={{ type: 'spring', stiffness: 280, damping: 22 }} className="h-full rounded-2xl border border-[#d9eaf6] bg-white/80 p-6 transition hover:border-[#a9d0ed] hover:shadow-[0_24px_55px_-32px_rgba(37,85,125,.38)]">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9]"><Icon size={20} /></div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#214968]">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">{item.description}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-28 relative overflow-hidden bg-[linear-gradient(125deg,#edf7ff_0%,#f8fbff_55%,#e8f4fd_100%)] py-24">
      <div aria-hidden className="pointer-events-none absolute -right-36 top-20 h-80 w-80 rounded-full border border-[#9cc9e8]/30" />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <Eyebrow>Projects &amp; releases</Eyebrow>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-[-.065em] text-[#173b5b] sm:text-5xl">
              Useful work, ready to <span className="text-[#438fc9]">explore.</span>
            </h2>
            <p className="max-w-xl text-sm leading-7 text-[#6b8499]">
              A growing collection of practical projects, tools and experiments. Some releases will be free to use; others will be paid products, with access and pricing made clear before you get them.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 border-y border-[#cfe2f1] py-8 md:grid-cols-2 md:gap-12">
          <Reveal delay={0.04}>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#b9d9ef] bg-white text-[#438fc9]"><Download size={17} /></span>
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#438fc9]">Free projects</p>
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-.045em] text-[#214968]">Useful things, freely shared.</h3>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[#6a8195]">
              Selected tools, starter projects and resources will be available to explore or download at no cost.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#b9d9ef] bg-white text-[#438fc9]"><Sparkles size={17} /></span>
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#438fc9]">Paid projects</p>
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-.045em] text-[#214968]">More capability, clearly priced.</h3>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[#6a8195]">
              Complete products and premium releases may have a one-time price or subscription. You’ll see the price and what’s included before choosing to buy.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-[-.045em] text-[#214968]">Want to get a project?</h3>
              <p className="mt-2 max-w-xl text-sm leading-7 text-[#6a8195]">
                Ask about available releases, request access or find out which projects are free and which are paid.
              </p>
            </div>
            <a
              href="/projects"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#244d70] px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_-16px_rgba(36,77,112,.6)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#286b9f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#438fc9]"
            >
              <ArrowUpRight size={16} aria-hidden />
              Explore projects
              <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </Reveal>
        <p className="mt-7 text-[10px] leading-6 text-[#7890a5]">
          Only released projects will be presented as available. Free and paid access, pricing and requirements will be labelled clearly.
        </p>
      </div>
    </section>
  );
}

function BuildProcess() {
  const steps = [
    { number: '01', title: 'Understand', description: 'Find the friction. Understand who experiences it, when it appears and what a genuinely better outcome looks like.' },
    { number: '02', title: 'Make a first version', description: 'Make one complete path work before expanding the feature list. A focused first version reveals more than a polished collection of unfinished ideas.' },
    { number: '03', title: 'Review and refine', description: 'Test the full journey—not just the happy path. Fix confusing states, edge cases and slow moments before adding another layer.' },
  ];
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>A deliberate build process</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">How ideas become products<span className="text-[#438fc9]">.</span></h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#6b8499]">Start with the friction, make one complete path work and refine it against real use. Add complexity only when it creates a noticeably better outcome.</p>
        </Reveal>
        <div className="mt-9 grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.05}>
              <article className="h-full rounded-2xl border border-[#d9eaf6] bg-white/85 p-6">
                <span className="font-display text-sm font-semibold tracking-[.12em] text-[#8bb8d8]">{step.number}</span>
                <h3 className="mt-5 font-display text-xl font-semibold text-[#214968]">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrinciplesSection() {
  const principles = [
    { number: '01', title: 'Useful over impressive', text: 'A feature matters when it solves a real problem. The goal is not to add AI everywhere; it is to make the right task easier.' },
    { number: '02', title: 'Clarity is a feature', text: 'Good interfaces explain what is happening, what needs attention and what will happen next—without making people work it out.' },
    { number: '03', title: 'Control stays visible', text: 'Automation should show its work. Important actions need understandable permissions, review points and a clear owner.' },
    { number: '04', title: 'Finish the experience', text: 'The details count: empty states, loading moments, edge cases, responsive layouts and the small transitions between them.' },
  ];
  return (
    <section className="relative isolate overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_50%,rgba(177,218,246,.24),transparent_42%)]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Principles, not shortcuts</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="max-w-xl font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">What makes a build worth using<span className="text-[#438fc9]">.</span></h2>
            <p className="max-w-sm text-sm leading-7 text-[#6b8499]">The strongest technology is not always the loudest. These are the checks I return to when shaping an idea into an experience.</p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {principles.map((item, index) => (
            <Reveal key={item.number} delay={index * .07}>
              <motion.article whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }} className="group relative h-full overflow-hidden rounded-2xl border border-[#d9eaf6] bg-white/80 p-6 sm:p-7">
                <div aria-hidden className="absolute -right-10 -top-12 h-36 w-36 rounded-full border border-[#b7d9f0]/55 transition-transform duration-700 group-hover:scale-125" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[.16em] text-[#8bb8d8]">{item.number}</span>
                  <span className="h-2 w-2 rounded-full bg-[#78bce8] shadow-[0_0_16px_rgba(120,188,232,.65)]" />
                </div>
                <h3 className="relative mt-8 font-display text-xl font-semibold tracking-[-.035em] text-[#214968]">{item.title}</h3>
                <p className="relative mt-3 max-w-lg text-sm leading-7 text-[#6a8195]">{item.text}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-6 pb-8 pt-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(120deg,#1c3852,#294e70_68%,#386b91)] p-8 shadow-[0_25px_75px_-45px_rgba(25,65,99,.3)] sm:p-12 lg:p-14">
        <Reveal>
          <div className="flex flex-col justify-between gap-9 md:flex-row md:items-end">
            <div>
              <Eyebrow light>Contact</Eyebrow>
              <h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-white sm:text-5xl">Let’s build<br />something meaningful<span className="text-[#b9e1ff]">.</span></h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#d0e2f0]">Have a project in mind, an interesting problem or an idea worth exploring? Get in touch.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={'mailto:' + EMAIL} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#244d70] transition hover:-translate-y-0.5 hover:bg-[#eaf5fd]"><Mail size={15} /> Email me</a>
              <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"><Youtube size={16} /> YouTube <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-7 text-xs text-[#7890a5] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
      <a href="/" className="font-display text-sm font-semibold text-[#315b7d]">Samarth Tiwari<span className="text-[#438fc9]">.</span></a>
      <span>© {new Date().getFullYear()} Samarth Tiwari</span>
      <div className="flex flex-wrap gap-4">
        <a href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer" className="transition hover:text-[#286b9f]">GitHub <ArrowUpRight className="ml-1 inline" size={12} /></a>
        <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="transition hover:text-[#286b9f]">YouTube <ArrowUpRight className="ml-1 inline" size={12} /></a>
      </div>
    </footer>
  );
}

function ProjectsPage() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden px-6 pb-20 pt-36 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(173,218,248,.42),transparent_34%),linear-gradient(125deg,#fff_0%,#f3f9ff_55%,#e8f5ff_100%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-44 h-96 w-96 rounded-full border border-[#9cc9e8]/25" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Project library</Eyebrow>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.075em] text-[#173b5b] sm:text-7xl">
            Built with intent.<br /><span className="text-[#438fc9]">Shared as it grows.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#587187]">
            A closer look at the products and experiments taking shape. Each project has its own purpose, progress and place to explore.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="group relative mt-14 overflow-hidden rounded-[2rem] border border-[#cfe2f1] bg-white/85 shadow-[0_28px_85px_-52px_rgba(35,83,123,.4)] backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-[#a9cfe9] hover:shadow-[0_34px_95px_-48px_rgba(35,83,123,.42)]">
            <div aria-hidden className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-[#9cc9e8]/35 transition-transform duration-700 group-hover:scale-110" />
            <div aria-hidden className="absolute -right-8 -top-12 h-64 w-64 rounded-full bg-[#dceffc]/55 blur-3xl" />
            <div className="relative grid lg:grid-cols-[1.05fr_.95fr]">
              <div className="flex flex-col items-start p-8 sm:p-11 lg:p-14">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#c9e1f2] bg-[#f1f8fe] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-[#438fc9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#69b4e7]" />
                  Featured project · In development
                </div>
                <div className="mt-8 flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[#c9e1f2] bg-[linear-gradient(145deg,#f7fbff,#e4f2fc)] text-[#347fb7] shadow-sm">
                    <BrainCircuit size={24} strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-sm font-semibold tracking-[.22em] text-[#6b8ba5]">CORTEX</span>
                </div>
                <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-.07em] text-[#173b5b] sm:text-5xl">
                  Conversations,<br /><span className="text-[#438fc9]">with intelligence.</span>
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-[#607a91] sm:text-base">
                  Cortex is an AI-powered workspace for WhatsApp Business. Shape an assistant around your business knowledge, manage customer conversations in one inbox and step in whenever a human response matters.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {['AI assistant', 'WhatsApp Business', 'Knowledge base', 'Human handoff'].map((tag) => (
                    <span key={tag} className="rounded-full border border-[#d9eaf6] bg-[#f5faff] px-3 py-1.5 text-[10px] font-semibold text-[#54758f]">{tag}</span>
                  ))}
                </div>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="https://cortex.samarthtiwari.com"
                    aria-label="Visit Cortex"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-16px_rgba(36,77,112,.6)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#286b9f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#438fc9]"
                  >
                    Visit Cortex <ArrowUpRight size={16} aria-hidden />
                  </a>
                  <span className="text-[11px] text-[#7890a5]">A product in active development</span>
                </div>
              </div>

              <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden border-t border-[#d9eaf6] bg-[radial-gradient(ellipse_at_50%_42%,rgba(164,211,243,.42),transparent_66%),linear-gradient(145deg,#f3f9fe,#e8f4fc)] p-7 sm:min-h-[390px] lg:border-l lg:border-t-0">
                <div aria-hidden className="absolute h-[310px] w-[310px] rounded-full border border-[#a8cde8]/45 sm:h-[390px] sm:w-[390px]" />
                <div aria-hidden className="absolute h-[250px] w-[250px] rounded-full border border-dashed border-[#9bc4e3]/55 sm:h-[320px] sm:w-[320px]" />
                <div className="relative w-full max-w-[340px] rotate-[-2deg] rounded-[1.5rem] border border-white bg-white/95 p-5 shadow-[0_28px_70px_-35px_rgba(36,77,112,.38)] transition-transform duration-500 group-hover:rotate-0">
                  <div className="flex items-center gap-3 border-b border-[#e3eef6] pb-4">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eaf5fd] text-[#347fb7]"><BrainCircuit size={18} /></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#214968]">Cortex assistant</p>
                      <p className="mt-1 flex items-center gap-1.5 text-[9px] text-[#7c94a7]"><span className="h-1.5 w-1.5 rounded-full bg-[#69b88a]" /> Conversation preview</p>
                    </div>
                    <Sparkles size={15} className="text-[#438fc9]" />
                  </div>
                  <div className="py-5">
                    <p className="mb-3 text-center text-[8px] font-bold uppercase tracking-[.16em] text-[#9ab0c1]">A more helpful first response</p>
                    <div className="ml-auto max-w-[86%] rounded-2xl rounded-br-sm bg-[#f0f5f8] px-3.5 py-3 text-[10px] leading-5 text-[#45647d]">
                      Can you tell me about your services?
                    </div>
                    <div className="mt-3 max-w-[90%] rounded-2xl rounded-bl-sm bg-[#e6f3fc] px-3.5 py-3 text-[10px] leading-5 text-[#244d70]">
                      Absolutely. I can explain the services using the information this business has added to its knowledge base.
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border-t border-[#e3eef6] pt-3 text-[9px] text-[#8198aa]">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[#e5f6ec] text-[#26945c]"><Code2 size={11} /></span>
                    Grounded in business knowledge · Human takeover available
                  </div>
                </div>
                <div className="absolute bottom-7 right-5 rounded-xl border border-[#d5e8f5] bg-white/95 px-3.5 py-2.5 shadow-lg sm:bottom-10 sm:right-8">
                  <p className="text-[9px] font-semibold text-[#214968]">People stay in control</p>
                  <p className="mt-1 text-[8px] text-[#7891a5]">Take over at any time</p>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.13}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#d5e6f2] pt-7">
            <p className="text-sm text-[#6a8195]">More projects will appear here as they are ready to share.</p>
            <a href={'mailto:' + EMAIL + '?subject=Project%20enquiry'} className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:-translate-y-0.5 hover:bg-white">
              <Mail size={15} /> Discuss a project <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </main>
  );
}

function AboutPage() {
  return (
    <main id="main-content" className="relative min-h-screen px-6 pb-16 pt-36 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#fff_0%,#f2f9ff_55%,#e7f4ff_100%)]" />
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <Eyebrow>Profile</Eyebrow>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.075em] text-[#173b5b] sm:text-7xl">I’m Samarth.<br /><span className="text-[#438fc9]">I build at the edge of ideas and technology.</span></h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-[#587187]">I’m Samarth Tiwari. My work is driven by a recurring question: how can technology take something complicated and make it feel clear? I explore that question through AI, software and automation—shaping ideas into interfaces, workflows and systems that have a practical purpose.</p>
        </Reveal>
        <div className="mt-16 grid gap-10 border-t border-[#cfe2f1] pt-10 md:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>What matters to me</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-[-.055em] text-[#214968]">Clarity first.<br />Build with intent.</h2>
          </Reveal>
          <Reveal delay={0.07}>
            <div className="space-y-5 text-sm leading-7 text-[#607a91]">
              <p>I care about the distance between an idea and something people can actually use. That means questioning unnecessary features, being precise about what a product does and treating the experience around the technology as part of the product itself.</p>
              <p>I’m especially interested in the space where AI meets everyday workflows: assistants that understand context, tools that take useful action and interfaces that make those capabilities understandable. I approach each project as a complete experience, not just a technical feature.</p>
              <p>I want this portfolio to show the work honestly as it develops: what is built, what is being tested and what is still an idea. Clear thinking matters as much as a finished interface.</p>
            </div>
          </Reveal>
        </div>
        <div className="mt-16">
          <Reveal><Eyebrow>Core disciplines</Eyebrow></Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            {FOCUS.map((item, index) => {
              const Icon = item.icon;
              return <Reveal key={item.title} delay={index * 0.05}><article className="h-full rounded-2xl border border-[#d9eaf6] bg-white/80 p-5"><Icon size={19} className="text-[#438fc9]" /><h3 className="mt-4 font-display text-base font-semibold text-[#214968]">{item.title}</h3><p className="mt-2 text-xs leading-6 text-[#6a8195]">{item.description}</p></article></Reveal>;
            })}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <a href="/projects" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#286b9f]">Explore projects <ArrowRight size={15} /></a>
          <a href={'mailto:' + EMAIL} className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e]">Get in touch <Mail size={14} /></a>
        </div>
      </div>
    </main>
  );
}

const NOTES = [
  {
    number: '01',
    title: 'A product should earn its complexity',
    body: 'A feature is not automatically an improvement. It adds interface weight, maintenance and another thing a user has to understand. Complexity is worth it when it removes a larger difficulty; otherwise, it is just a longer route to the same outcome.',
    takeaway: 'Before adding a feature, identify the friction it removes and how you will know it worked.',
  },
  {
    number: '02',
    title: 'Trust is part of the interface',
    body: 'Trust is built in the moments when a system is uncertain, waiting or unable to complete a task. Clear status, honest limitations and understandable recovery paths matter just as much as the ideal flow.',
    takeaway: 'Never make users guess what the system did, what it is doing or how to undo it.',
  },
  {
    number: '03',
    title: 'Intelligent automation should reduce friction, not agency',
    body: 'Automation is most useful when it takes care of repetition, not responsibility. A system can gather context, prepare options and carry out routine steps, but meaningful decisions should remain visible and appropriately controlled.',
    takeaway: 'Delegate the steps. Keep ownership of the decision.',
  },
];

function ThoughtsPage() {
  return (
    <main id="main-content" className="relative min-h-screen px-6 pb-16 pt-36 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#fff_0%,#f2f9ff_55%,#e7f4ff_100%)]" />
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <Eyebrow>Notes from the process</Eyebrow>
          <h1 className="font-display text-5xl font-semibold tracking-[-.075em] text-[#173b5b] sm:text-7xl">Thoughts &amp; <span className="text-[#438fc9]">notes.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#587187]">Notes on the decisions behind digital products: where AI helps, where automation needs boundaries and why clarity is often more valuable than another feature. These are considered viewpoints, not universal rules.</p>
        </Reveal>
        <div className="mt-14 space-y-4">
          {NOTES.map((note, index) => (
            <Reveal key={note.number} delay={index * 0.05}>
              <article className="grid gap-5 rounded-2xl border border-[#d9eaf6] bg-white/85 p-6 sm:grid-cols-[70px_1fr] sm:p-8">
                <span className="font-display text-2xl font-semibold tracking-[-.05em] text-[#8bb8d8]">{note.number}</span>
                <div>
                  <h2 className="font-display text-xl font-semibold tracking-[-.035em] text-[#214968] sm:text-2xl">{note.title}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-[#6a8195]">{note.body}</p>
                  <p className="mt-5 border-l-2 border-[#78b4df] pl-4 text-xs font-semibold leading-6 text-[#426f91]">{note.takeaway}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-7 text-xs text-[#7890a5]">I’ll add more as projects create better questions—and as experience changes my answers.</p>
      </div>
    </main>
  );
}

function StaticApexPage() {
  const particles = Array.from({ length: 48 }, (_, index) => (index * 360) / 48);
  return (
    <main id="main-content" className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_46%,rgba(126,190,232,.34),transparent_40%),linear-gradient(125deg,#fff_0%,#f4faff_52%,#e7f4ff_100%)]" />
      <div aria-hidden className="absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full border border-[#a9d2ee]/30" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[.72fr_1.28fr]">
        <Reveal>
          <Eyebrow>Independent experiment</Eyebrow>
          <h1 className="font-display text-5xl font-semibold leading-[.98] tracking-[-.075em] text-[#173b5b] sm:text-7xl">Static Apex<span className="text-[#438fc9]">.</span></h1>
          <p className="mt-6 text-sm font-medium tracking-wide text-[#6b8ba5] sm:text-base">A quieter experiment. Details will follow when the direction is ready.</p>
          <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-[#83a9c7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#68b5e8] shadow-[0_0_12px_rgba(104,181,232,.8)]" />
            In progress
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative mx-auto grid aspect-square w-full max-w-[660px] place-items-center">
            <div aria-hidden className="absolute inset-[2%] rounded-full border border-[#91c4e7]/25" />
            <div aria-hidden className="absolute inset-[9%] rounded-full border border-dashed border-[#91c4e7]/35 apex-orbit" />
            <div aria-hidden className="absolute inset-[16%] rounded-full bg-[#a7d8f7]/20 blur-3xl" />
            <div className="relative grid aspect-square w-[82%] place-items-center rounded-full">
              <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                  <radialGradient id="apex-glow"><stop offset="0%" stopColor="#83c5ef" stopOpacity=".36" /><stop offset="68%" stopColor="#7bb9e8" stopOpacity=".08" /><stop offset="100%" stopColor="#7bb9e8" stopOpacity="0" /></radialGradient>
                  <linearGradient id="apex-line"><stop offset="0%" stopColor="#a8dcfa" /><stop offset="48%" stopColor="#367fb9" /><stop offset="100%" stopColor="#8ed0f5" /></linearGradient>
                </defs>
                <circle cx="200" cy="200" r="190" fill="url(#apex-glow)" />
                <path className="apex-wave apex-wave-one" d="M200 27 C248 20 284 45 326 77 C366 108 384 159 367 207 C352 258 330 294 282 330 C239 362 186 377 137 352 C88 327 43 296 31 245 C18 194 31 143 67 101 C101 61 151 34 200 27Z" fill="none" stroke="url(#apex-line)" strokeWidth="3.2" />
                <path className="apex-wave apex-wave-two" d="M200 47 C251 38 292 65 321 99 C351 134 360 174 348 217 C336 260 303 297 267 321 C225 350 183 350 143 332 C98 311 64 279 53 237 C39 190 54 153 82 119 C111 84 153 56 200 47Z" fill="none" stroke="#68afe0" strokeOpacity=".58" strokeWidth="2" />
                <path className="apex-wave apex-wave-three" d="M200 67 C246 58 282 83 309 112 C335 143 344 179 332 217 C321 254 292 285 258 306 C222 329 183 331 149 314 C110 296 81 269 70 232 C59 195 69 159 96 129 C123 99 160 74 200 67Z" fill="none" stroke="#9bd5f4" strokeOpacity=".7" strokeWidth="1.2" />
              </svg>
              <div className="apex-particles" aria-hidden="true">{particles.map((angle) => <span key={angle} style={{ transform: 'rotate(' + angle + 'deg) translateX(190px)' }} />)}</div>
              <div className="apex-particles apex-particles-inner" aria-hidden="true">{particles.slice(0, 24).map((angle, index) => <span key={angle} style={{ transform: 'rotate(' + (angle + 7) + 'deg) translateX(' + (142 + (index % 3) * 8) + 'px)' }} />)}</div>
              <div className="relative z-10 text-center">
                <span className="block font-display text-4xl font-semibold tracking-[-.075em] text-[#245f96] sm:text-5xl">Static</span>
                <span className="block font-display text-4xl font-semibold tracking-[-.075em] text-[#438fc9] sm:text-5xl">Apex</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const isProjectsPage = currentPath === '/projects';
  const isAboutPage = currentPath === '/about';
  const isThoughtsPage = currentPath === '/thoughts';
  const isStaticApexPage = currentPath === '/static-apex';

  useEffect(() => {
    if (currentPath === '/' && window.location.hash) {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  }, [currentPath]);

  useEffect(() => {
    const page = isProjectsPage
      ? { title: 'Projects — Samarth Tiwari', description: 'A library of projects, tools and products by Samarth Tiwari. New releases are in preparation.' }
      : isAboutPage
        ? { title: 'About Samarth Tiwari', description: 'Samarth Tiwari — AI builder and developer working across intelligent systems, automation and digital products.' }
        : isThoughtsPage
          ? { title: 'Thoughts & Notes — Samarth Tiwari', description: 'Perspectives on applied AI, software, automation, product design and building useful technology.' }
          : isStaticApexPage
            ? { title: 'Static Apex — A Concept in Progress', description: 'An early independent concept exploring intuitive intelligent technology.' }
            : { title: 'Samarth Tiwari — AI Builder & Developer', description: 'The portfolio of Samarth Tiwari: AI experiments, intelligent agents, software, automation and digital products.' };
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://samarthtiwari.com' + (currentPath === '/' ? '' : currentPath));
  }, [currentPath, isProjectsPage, isAboutPage, isThoughtsPage, isStaticApexPage]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#f8fbff] font-body text-[#173b5b]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <ScrollProgress />
        <Header />
        {isProjectsPage ? <ProjectsPage /> : isStaticApexPage ? <StaticApexPage /> : isAboutPage ? <AboutPage /> : isThoughtsPage ? <ThoughtsPage /> : (
          <main id="main-content">
            <Hero />
            <FocusSection />
            <SelectedWork />
            <BuildProcess />
            <PrinciplesSection />
            <Contact />
          </main>
        )}
        <Footer />
      </div>
    </MotionConfig>
  );
}
