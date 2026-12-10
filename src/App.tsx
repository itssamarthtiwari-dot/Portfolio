import { useEffect, useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Compass,
  Github,
  Mail,
  Menu,
  Sparkles,
  Youtube,
  X,
} from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';

const EMAIL = 'getsamarthtiwari@gmail.com';
const GITHUB_URL = 'https://github.com/itssamarthtiwari-dot/Portfolio';
const YOUTUBE_URL = 'https://www.youtube.com/@itssamarthtiwari';

const navigation = [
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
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
    <section id="home" className="relative isolate flex min-h-[min(760px,100svh)] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_38%,rgba(173,218,248,.48),transparent_38%),linear-gradient(125deg,#fff_0%,#f5faff_48%,#e8f5ff_100%)]" />
      <div aria-hidden className="absolute -right-28 top-28 -z-10 h-80 w-80 rounded-full border border-[#9cc9e8]/25" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div>
          <Reveal><Eyebrow>Student · Curious by nature</Eyebrow></Reveal>
          <Reveal delay={0.04}>
            <h1 className="max-w-[720px] font-display text-[clamp(3.5rem,8vw,6.8rem)] font-semibold leading-[.94] tracking-[-.085em] text-[#173b5b]">
              Learning by
              <br />
              <span className="text-[#438fc9]">building.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.09}>
            <p className="mt-7 max-w-[560px] text-base leading-[1.9] text-[#587187] sm:text-lg">
              I’m Samarth Tiwari. I’m interested in technology, artificial intelligence and thoughtful digital experiences. This is where I share what I’m exploring and the projects I’m working on.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-15px_rgba(36,77,112,.55)] transition hover:-translate-y-0.5 hover:bg-[#286b9f]">
                See my work <ArrowRight size={15} />
              </a>
              <a href="/about" className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:bg-white">
                A little about me <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.19}>
            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#b7d5eb]/70 pt-5 text-[11px] font-semibold text-[#6b8499]">
              <span>Technology</span>
              <span>AI</span>
              <span>Web &amp; design</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto w-full max-w-[390px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(145deg,rgba(255,255,255,.96),rgba(220,239,253,.94))] p-7 shadow-[0_30px_80px_-52px_rgba(34,91,137,.38)] sm:p-9">
            <div aria-hidden className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-[#83b8df]/35" />
            <div className="relative flex items-center justify-between border-b border-[#b9d7ec]/70 pb-5">
              <span className="text-[10px] font-bold uppercase tracking-[.18em] text-[#6686a0]">Personal workspace</span>
              <Sparkles size={16} className="text-[#438fc9]" />
            </div>
            <div className="relative flex min-h-[245px] flex-col justify-center py-8">
              <div aria-label="ST monogram" className="font-display text-[clamp(8rem,19vw,10rem)] font-semibold leading-[.78] tracking-[-.13em] text-[#397fb4]">
                S<span className="text-[#9bcbed]">T.</span>
              </div>
              <p className="mt-7 max-w-[245px] text-sm leading-6 text-[#58758d]">
                Curious about how things work. Interested in making useful things.
              </p>
            </div>
            <div className="relative flex items-center justify-between border-t border-[#b9d7ec]/70 pt-5 text-[10px] font-semibold text-[#6686a0]">
              <span>Explore</span><span>Learn</span><span>Create</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FOCUS = [
  { icon: BrainCircuit, title: 'AI & intelligent tools', description: 'Understanding what AI can do, where it helps and how to use it thoughtfully.' },
  { icon: Code2, title: 'Building for the web', description: 'Learning how websites are structured, designed and made to work across devices.' },
  { icon: Compass, title: 'Design & product thinking', description: 'Exploring how clear ideas become simple, useful digital experiences.' },
];

function FocusSection() {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>What I’m exploring</Eyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">Areas of curiosity<span className="text-[#438fc9]">.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6b8499]">Not a list of expert claims—just the subjects I’m actively interested in learning more about.</p>
          </div>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-3">
          {FOCUS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-[#d9eaf6] bg-white/80 p-6 transition hover:-translate-y-1 hover:border-[#a9d0ed] hover:shadow-[0_20px_45px_-32px_rgba(37,85,125,.3)]">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9]"><Icon size={20} /></div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#214968]">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">{item.description}</p>
                </article>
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
    <section id="work" className="relative px-6 py-20 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#edf7ff_0%,#f8fbff_55%,#e8f4fd_100%)]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Work in progress</Eyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">A couple of things I’m making<span className="text-[#438fc9]">.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6b8499]">A short list of real projects, not filler cards.</p>
          </div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col rounded-[1.6rem] border border-white/90 bg-white/90 p-7 shadow-[0_16px_45px_-34px_rgba(37,85,125,.25)] sm:p-8">
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf5fd] text-[#438fc9]"><Code2 size={22} /></div>
                <span className="rounded-full border border-[#d8eaf7] bg-[#f3f9fe] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.12em] text-[#5886a9]">Live website</span>
              </div>
              <p className="mt-7 text-[10px] font-bold uppercase tracking-[.16em] text-[#79a9ca]">Personal project</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-.04em] text-[#214968]">This portfolio</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#6a8195]">A website I’m designing and improving as a place to introduce myself, document what I’m learning and share the projects I make.</p>
              <dl className="mt-6 grid gap-4 border-t border-[#e5eff7] pt-5 sm:grid-cols-2">
                <div><dt className="text-[10px] font-bold uppercase tracking-[.13em] text-[#83a6c1]">My contribution</dt><dd className="mt-1 text-xs leading-6 text-[#58758d]">Planning, visual design, frontend implementation and iteration.</dd></div>
                <div><dt className="text-[10px] font-bold uppercase tracking-[.13em] text-[#83a6c1]">What I’m practising</dt><dd className="mt-1 text-xs leading-6 text-[#58758d]">Responsive layouts, accessible navigation, page structure and motion.</dd></div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'].map((tag) => <span key={tag} className="rounded-full bg-[#eef6fc] px-3 py-1.5 text-[10px] font-semibold text-[#527b9a]">{tag}</span>)}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <a href="https://samarthtiwari.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#286b9f]">Visit website <ArrowUpRight size={14} /></a>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] px-4 py-3 text-xs font-semibold text-[#315d7e] transition hover:bg-[#f4faff]"><Github size={14} /> Source code</a>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.07}>
            <article className="flex h-full flex-col rounded-[1.6rem] border border-white/90 bg-white/90 p-7 shadow-[0_16px_45px_-34px_rgba(37,85,125,.25)] sm:p-8">
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf5fd] text-[#438fc9]"><BrainCircuit size={22} /></div>
                <span className="rounded-full border border-[#d8eaf7] bg-[#f3f9fe] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.12em] text-[#5886a9]">Early concept</span>
              </div>
              <p className="mt-7 text-[10px] font-bold uppercase tracking-[.16em] text-[#79a9ca]">Independent exploration</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-.04em] text-[#214968]">Static Apex</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#6a8195]">An early concept exploring how an intelligent technology idea could have a clear identity and intuitive visual language. It is still taking shape.</p>
              <dl className="mt-6 grid gap-4 border-t border-[#e5eff7] pt-5 sm:grid-cols-2">
                <div><dt className="text-[10px] font-bold uppercase tracking-[.13em] text-[#83a6c1]">Current focus</dt><dd className="mt-1 text-xs leading-6 text-[#58758d]">A blue animated wave, orbiting particles and a clear visual identity.</dd></div>
                <div><dt className="text-[10px] font-bold uppercase tracking-[.13em] text-[#83a6c1]">Project stage</dt><dd className="mt-1 text-xs leading-6 text-[#58758d]">Visual concept only; the wider idea is not being presented as a finished product.</dd></div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Concept design', 'SVG', 'CSS animation', 'Visual exploration'].map((tag) => <span key={tag} className="rounded-full bg-[#eef6fc] px-3 py-1.5 text-[10px] font-semibold text-[#527b9a]">{tag}</span>)}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <a href="/static-apex" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#286b9f]">View concept <ArrowRight size={14} /></a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function BuildProcess() {
  const steps = [
    { number: '01', title: 'Understand', description: 'Start with the purpose, the people it should help and the problem worth solving.' },
    { number: '02', title: 'Make a first version', description: 'Turn the idea into a small, working experience instead of adding features without a reason.' },
    { number: '03', title: 'Review and refine', description: 'Check the details, test different screen sizes, listen to feedback and improve what matters.' },
  ];
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>From idea to iteration</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">How I approach building<span className="text-[#438fc9]">.</span></h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#6b8499]">A simple process I’m practising with personal projects—focused on usefulness, clarity and steady improvement.</p>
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

function Contact() {
  return (
    <section id="contact" className="px-6 pb-8 pt-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(120deg,#1c3852,#294e70_68%,#386b91)] p-8 shadow-[0_25px_75px_-45px_rgba(25,65,99,.3)] sm:p-12 lg:p-14">
        <Reveal>
          <div className="flex flex-col justify-between gap-9 md:flex-row md:items-end">
            <div>
              <Eyebrow light>Contact</Eyebrow>
              <h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-white sm:text-5xl">Let’s talk about<br />something interesting<span className="text-[#b9e1ff]">.</span></h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#d0e2f0]">Have a question, a thoughtful idea or feedback about a project? You can reach me here.</p>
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

function AboutPage() {
  return (
    <main id="main-content" className="relative min-h-screen px-6 pb-16 pt-36 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#fff_0%,#f2f9ff_55%,#e7f4ff_100%)]" />
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <Eyebrow>A little context</Eyebrow>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.075em] text-[#173b5b] sm:text-7xl">I’m Samarth.<br /><span className="text-[#438fc9]">Still learning. Always curious.</span></h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-[#587187]">I’m a student interested in technology, artificial intelligence and the way digital products are designed. I enjoy exploring how things work, trying ideas and learning through projects.</p>
        </Reveal>
        <div className="mt-16 grid gap-10 border-t border-[#cfe2f1] pt-10 md:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>What matters to me</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-[-.055em] text-[#214968]">Curiosity first.<br />Progress through practice.</h2>
          </Reveal>
          <Reveal delay={0.07}>
            <div className="space-y-5 text-sm leading-7 text-[#607a91]">
              <p>I don’t want this site to be a collection of inflated titles or claims. I’d rather show what I’m exploring, what I’ve made and how the work develops over time.</p>
              <p>Right now, this portfolio is one of my main ways to practise: planning a clear experience, shaping its visual identity, building the pages and improving the details.</p>
              <p>My interests will keep changing as I learn. This page should reflect that honestly.</p>
            </div>
          </Reveal>
        </div>
        <div className="mt-16">
          <Reveal><Eyebrow>Current areas of exploration</Eyebrow></Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            {FOCUS.map((item, index) => {
              const Icon = item.icon;
              return <Reveal key={item.title} delay={index * 0.05}><article className="h-full rounded-2xl border border-[#d9eaf6] bg-white/80 p-5"><Icon size={19} className="text-[#438fc9]" /><h3 className="mt-4 font-display text-base font-semibold text-[#214968]">{item.title}</h3><p className="mt-2 text-xs leading-6 text-[#6a8195]">{item.description}</p></article></Reveal>;
            })}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <a href="/#work" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#286b9f]">See current projects <ArrowRight size={15} /></a>
          <a href={'mailto:' + EMAIL} className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e]">Get in touch <Mail size={14} /></a>
        </div>
      </div>
    </main>
  );
}

const NOTES = [
  {
    number: '01',
    title: 'A portfolio should show the work',
    body: 'A personal website is more useful when it makes the projects easy to find, explains what each one is and gives visitors a working link to explore further.',
    takeaway: 'Keep the project list short, specific and connected to real work.',
  },
  {
    number: '02',
    title: 'Visual consistency is part of usability',
    body: 'Colours, spacing and navigation should feel related from page to page. A design can be expressive without making every section compete for attention.',
    takeaway: 'Use one visual system and let the content do the talking.',
  },
  {
    number: '03',
    title: 'A first version is a starting point',
    body: 'Building this site has made iteration feel practical: notice what is confusing, remove what adds little value, then improve the parts people actually use.',
    takeaway: 'Improve with a reason, not just to add more effects.',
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
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#587187]">A few practical ideas I’m learning while exploring technology and building this portfolio. These are working notes, not expert advice or finished essays.</p>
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
        <p className="mt-7 text-xs text-[#7890a5]">I’ll add to these notes as I have more real things to share.</p>
      </div>
    </main>
  );
}

function StaticApexPage() {
  const particles = Array.from({ length: 32 }, (_, index) => (index * 360) / 32);
  return (
    <main id="main-content" className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_42%,rgba(173,218,248,.5),transparent_42%),linear-gradient(125deg,#fff_0%,#f5faff_55%,#e8f5ff_100%)]" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <Eyebrow>Early concept</Eyebrow>
          <h1 className="font-display text-5xl font-semibold leading-[.98] tracking-[-.075em] text-[#173b5b] sm:text-7xl">Static Apex<span className="text-[#438fc9]">.</span></h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-[#587187]">An independent concept exploring how an intelligent technology idea could feel more intuitive. The direction is still evolving, so I’m keeping the details simple for now.</p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[.16em] text-[#79a9ca]">Currently exploring · More soon</p>
          <a href="/" className="mt-9 inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#286b9f]">Back to portfolio <ArrowRight size={15} /></a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative mx-auto grid aspect-square w-full max-w-[500px] place-items-center">
            <div aria-hidden className="absolute inset-[8%] rounded-full border border-[#91c4e7]/45" />
            <div aria-hidden className="absolute inset-[17%] rounded-full border border-dashed border-[#91c4e7]/55 apex-orbit" />
            <div className="relative grid aspect-square w-[72%] place-items-center rounded-full">
              <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                  <radialGradient id="apex-glow"><stop offset="0%" stopColor="#7bb9e8" stopOpacity=".28" /><stop offset="72%" stopColor="#7bb9e8" stopOpacity=".04" /><stop offset="100%" stopColor="#7bb9e8" stopOpacity="0" /></radialGradient>
                  <linearGradient id="apex-line"><stop offset="0%" stopColor="#8cc9f0" /><stop offset="50%" stopColor="#286baf" /><stop offset="100%" stopColor="#9bd8fa" /></linearGradient>
                </defs>
                <circle cx="200" cy="200" r="174" fill="url(#apex-glow)" />
                <path className="apex-wave" d="M200 32 C252 22 294 48 330 83 C367 119 378 164 365 211 C354 261 326 307 282 338 C238 369 184 375 137 354 C88 333 49 296 34 248 C18 197 31 147 61 107 C93 65 145 42 200 32Z" fill="none" stroke="url(#apex-line)" strokeWidth="3" />
                <path className="apex-wave apex-wave-secondary" d="M200 53 C247 44 288 69 318 101 C348 133 359 174 347 215 C336 257 310 293 271 319 C232 345 188 350 145 331 C102 313 68 281 55 238 C42 196 53 154 80 120 C108 85 153 61 200 53Z" fill="none" stroke="#72b6e4" strokeOpacity=".42" strokeWidth="1.5" />
              </svg>
              <div className="apex-particles" aria-hidden="true">{particles.map((angle) => <span key={angle} style={{ transform: 'rotate(' + angle + 'deg) translateX(164px)' }} />)}</div>
              <div className="relative z-10 text-center">
                <span className="block font-display text-3xl font-semibold tracking-[-.07em] text-[#245f96] sm:text-4xl">Static</span>
                <span className="block font-display text-3xl font-semibold tracking-[-.07em] text-[#438fc9] sm:text-4xl">Apex</span>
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
  const isAboutPage = currentPath === '/about';
  const isThoughtsPage = currentPath === '/thoughts';
  const isStaticApexPage = currentPath === '/static-apex';

  useEffect(() => {
    const page = isAboutPage
      ? { title: 'About Samarth Tiwari', description: 'About Samarth Tiwari, a student exploring technology, AI and digital experiences.' }
      : isThoughtsPage
        ? { title: 'Thoughts & Notes — Samarth Tiwari', description: 'Practical notes from learning, exploring technology and building a personal portfolio.' }
        : isStaticApexPage
          ? { title: 'Static Apex — A Concept in Progress', description: 'An early independent concept exploring intuitive intelligent technology.' }
          : { title: 'Samarth Tiwari — Learning by Building', description: 'A student exploring technology, artificial intelligence and digital experiences through learning and personal projects.' };
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://samarthtiwari.com' + (currentPath === '/' ? '' : currentPath));
  }, [currentPath, isAboutPage, isThoughtsPage, isStaticApexPage]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-hidden bg-[#f8fbff] font-body text-[#173b5b]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <Header />
        {isStaticApexPage ? <StaticApexPage /> : isAboutPage ? <AboutPage /> : isThoughtsPage ? <ThoughtsPage /> : (
          <main id="main-content">
            <Hero />
            <FocusSection />
            <SelectedWork />
            <BuildProcess />
            <Contact />
          </main>
        )}
        <Footer />
      </div>
    </MotionConfig>
  );
}
