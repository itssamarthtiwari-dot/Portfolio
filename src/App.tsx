import { useState, type CSSProperties, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, BookOpen, Compass, Lightbulb,
  Mail, Menu, X, Youtube, Sparkles, Globe2, Code2, Layers3,
} from 'lucide-react';
import { CONTACT, FOCUS_AREAS } from '@/lib/data';

const YOUTUBE_URL = 'https://www.youtube.com/@itssamarthtiwari';
const navigation = [
  { label: 'About', href: '/about' },
  { label: 'Thoughts', href: '/thoughts' },
  { label: 'Contact', href: '/#contact' },
];

function Reveal({ children, className = '', delay = 0 }: {
  children: ReactNode; className?: string; delay?: number;
}) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#438fc9]">
    <span className="h-1.5 w-1.5 rounded-full bg-[#438fc9] shadow-[0_0_0_5px_rgba(67,143,201,.12)]" />{children}
  </p>;
}

function Header({ active = '' }: { active?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7">
      <nav aria-label="Main navigation" className="mx-auto flex h-[68px] max-w-6xl items-center justify-between rounded-2xl border border-white/80 bg-white/80 px-5 shadow-[0_12px_40px_-25px_rgba(28,73,111,.28)] backdrop-blur-2xl sm:px-7">
        <a href="/" onClick={() => setOpen(false)} className="font-display text-[15px] font-bold tracking-[-.045em] text-[#173b5b]">
          Samarth Tiwari<span className="text-[#438fc9]">.</span>
        </a>
        <div className="hidden items-center gap-1 rounded-xl border border-[#deedf8] bg-[#f7fbff]/80 p-1 md:flex">
          {navigation.map(item => <a key={item.label} href={item.href}
            className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition ${active === item.label ? 'bg-white text-[#286b9f] shadow-sm' : item.label === 'Contact' ? 'bg-[#244d70] text-white hover:bg-[#286b9f]' : 'text-[#617b91] hover:bg-white hover:text-[#286b9f]'}`}>
            {item.label}
          </a>)}
        </div>
        <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          aria-controls="mobile-menu" onClick={() => setOpen(v => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-[#d8e8f5] text-[#244d6d] md:hidden">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open && <div id="mobile-menu" className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden">
        {navigation.map(item => <a key={item.label} href={item.href} onClick={() => setOpen(false)}
          className="block rounded-xl px-4 py-3.5 text-sm font-semibold text-[#355873] transition hover:bg-[#f0f8ff]">{item.label}</a>)}
      </div>}
    </header>
  );
}

function Hero() {
  return <section className="relative isolate flex min-h-[790px] items-center overflow-hidden px-6 pb-20 pt-36 sm:px-10 lg:px-12">
    <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_42%,rgba(171,218,248,.55),transparent_38%),linear-gradient(120deg,#fff_0%,#f5faff_42%,#e6f4ff_100%)]" />
    <div aria-hidden className="absolute -right-36 top-28 -z-10 h-[480px] w-[480px] rounded-full border border-[#8bbde0]/20" />
    <div aria-hidden className="absolute -right-16 top-48 -z-10 h-[300px] w-[300px] rounded-full border border-[#8bbde0]/25" />
    <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-20">
      <div>
        <Reveal><Eyebrow>A personal space for ideas</Eyebrow></Reveal>
        <Reveal delay={.05}><h1 className="max-w-[720px] font-display text-[clamp(3.8rem,8vw,7.2rem)] font-semibold leading-[.91] tracking-[-.09em] text-[#173b5b]">
          Hello, I’m<br />Samarth<span className="text-[#438fc9]">.</span>
        </h1></Reveal>
        <Reveal delay={.1}><p className="mt-8 max-w-[550px] text-base leading-[1.95] text-[#587187] sm:text-lg">
          A student curious about artificial intelligence, technology and the ideas that shape what comes next. I enjoy learning how things work, asking better questions and exploring possibilities.
        </p></Reveal>
        <Reveal delay={.15}><div className="mt-9 flex flex-wrap gap-3">
          <a href="/about" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-16px_rgba(36,77,112,.55)] transition hover:-translate-y-0.5 hover:bg-[#286b9f]">More about me <ArrowUpRight size={15} /></a>
          <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:bg-white"><Youtube size={16} /> YouTube <ArrowUpRight size={14} /></a>
        </div></Reveal>
        <Reveal delay={.2}><div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#b7d5eb]/70 pt-5 text-[11px] font-semibold text-[#6b8499]">
          <span>Artificial intelligence</span><span>Technology</span><span>Creative thinking</span>
        </div></Reveal>
      </div>
      <Reveal delay={.12} className="mx-auto w-full max-w-[440px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(145deg,rgba(255,255,255,.94),rgba(215,238,253,.94))] p-7 shadow-[0_35px_90px_-55px_rgba(34,91,137,.42)] sm:p-9">
          <div aria-hidden className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#83b8df]/30" />
          <div className="relative flex items-center justify-between border-b border-[#b9d7ec]/70 pb-5">
            <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#6686a0]">A curious mind</span><Sparkles size={17} className="text-[#438fc9]" />
          </div>
          <div className="relative flex min-h-[270px] flex-col justify-center py-9">
            <div className="font-display text-[clamp(10rem,20vw,13rem)] font-semibold leading-[.75] tracking-[-.14em] text-[#397fb4]">S<span className="text-[#9bcbed]">.</span></div>
            <p className="mt-8 max-w-[250px] text-sm leading-6 text-[#58758d]">Learning, questioning and finding new ways to look at the world.</p>
          </div>
          <div className="relative grid grid-cols-3 gap-2 border-t border-[#b9d7ec]/70 pt-5 text-[10px] font-semibold text-[#6686a0]">
            <span className="flex items-center gap-1.5"><BookOpen size={13} className="text-[#438fc9]" /> Learn</span>
            <span className="flex items-center gap-1.5"><Compass size={13} className="text-[#438fc9]" /> Explore</span>
            <span className="flex items-center gap-1.5"><Lightbulb size={13} className="text-[#438fc9]" /> Imagine</span>
          </div>
        </div>
      </Reveal>
    </div>
  </section>;
}

const highlights = [
  { title: 'Learning the fundamentals', description: 'Building understanding through curiosity, questions and consistent learning.', icon: BookOpen },
  { title: 'Exploring what’s next', description: 'Following ideas across AI, technology, creativity and entrepreneurship.', icon: Compass },
  { title: 'Creating and sharing', description: 'Using this site and my YouTube channel as places to express ideas and learn by doing.', icon: Lightbulb },
];

function Journey() {
  return <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal><div className="grid gap-5 md:grid-cols-[.9fr_1.1fr] md:items-end">
        <div><Eyebrow>The journey so far</Eyebrow><h2 className="max-w-lg font-display text-4xl font-semibold leading-[1.08] tracking-[-.07em] text-[#173b5b] sm:text-5xl">Curiosity first. <span className="font-serif font-normal italic text-[#438fc9]">Progress always.</span></h2></div>
        <p className="max-w-xl text-sm leading-7 text-[#607a91]">I’m a student at the beginning of a long learning journey. Instead of dressing up a list of awards, I’d rather share the work that matters right now: learning, exploring and making things along the way.</p>
      </div></Reveal>
      <div className="mt-11 grid gap-3 md:grid-cols-3">
        {highlights.map((item, i) => { const Icon = item.icon; return <Reveal key={item.title} delay={i * .06}>
          <article className="h-full rounded-2xl border border-white/90 bg-white/75 p-6 shadow-[0_18px_45px_-34px_rgba(37,85,125,.28)] backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white">
            <div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[.16em] text-[#79a9ca]">0{i + 1}</span><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9]"><Icon size={19} /></span></div>
            <h3 className="mt-6 font-display text-lg font-semibold tracking-[-.035em] text-[#214968]">{item.title}</h3>
            <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">{item.description}</p>
          </article>
        </Reveal>; })}
      </div>
      <p className="mt-6 text-xs leading-6 text-[#7890a5]">A living record of what I’m learning — with room for the next chapter.</p>
    </div>
  </section>;
}


const exploration = [
  { number: '01', title: 'Artificial intelligence', detail: 'How intelligent tools work, where they are useful and how people can use them thoughtfully.' },
  { number: '02', title: 'The technology around us', detail: 'The products, systems and ideas changing how we learn, communicate and create.' },
  { number: '03', title: 'Ideas into reality', detail: 'The connection between creative thinking, useful problem-solving and entrepreneurship.' },
];

function Exploration() {
  return <section className="px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><Eyebrow>What I’m exploring</Eyebrow><h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-[-.07em] text-[#173b5b] sm:text-5xl">Questions worth <span className="font-serif font-normal italic text-[#438fc9]">following.</span></h2></div>
        <p className="max-w-md text-sm leading-7 text-[#607a91]">A few broad directions that keep me curious. I’m treating these as learning paths, not a list of expertise.</p>
      </div></Reveal>
      <div className="mt-10 divide-y divide-[#b7d5eb]/70 border-y border-[#b7d5eb]/70">
        {exploration.map((item, i) => <Reveal key={item.number} delay={i * .05}>
          <article className="grid gap-3 py-6 sm:grid-cols-[70px_1fr_1.1fr] sm:items-center sm:gap-6">
            <span className="font-display text-sm font-semibold text-[#8bb8d8]">{item.number}</span>
            <h3 className="font-display text-xl font-semibold tracking-[-.04em] text-[#214968]">{item.title}</h3>
            <p className="max-w-lg text-sm leading-6 text-[#6a8195]">{item.detail}</p>
          </article>
        </Reveal>)}
      </div>
      <div className="mt-7"><a href="/thoughts" className="inline-flex items-center gap-2 text-sm font-semibold text-[#397fb4] transition hover:gap-3">Explore all my interests <ArrowUpRight size={15} /></a></div>
    </div>
  </section>;
}

function Approach() {
  const steps = [
    { title: 'Stay curious', copy: 'Start with questions. Look for context before jumping to conclusions.' },
    { title: 'Understand the details', copy: 'Break complicated ideas into smaller parts and learn how they fit together.' },
    { title: 'Try, reflect, improve', copy: 'Experiment where possible, notice what works and keep refining the approach.' },
  ];
  return <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(125deg,rgba(255,255,255,.9),rgba(226,243,255,.86))] p-7 shadow-[0_24px_70px_-54px_rgba(40,104,150,.3)] sm:p-10 lg:p-12">
      <Reveal><div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-14">
        <div><Eyebrow>A work in progress</Eyebrow><h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-.07em] text-[#173b5b] sm:text-5xl">How I like to <span className="font-serif font-normal italic text-[#438fc9]">learn.</span></h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#607a91]">There’s no shortcut to understanding. This is the simple approach I try to bring to new subjects and ideas.</p></div>
        <div className="space-y-6">
          {steps.map((step, i) => <div key={step.title} className="grid grid-cols-[42px_1fr] gap-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#c7e0f1] bg-white/80 font-display text-sm font-semibold text-[#438fc9]">0{i + 1}</span>
            <div><h3 className="font-display text-lg font-semibold text-[#214968]">{step.title}</h3><p className="mt-1 text-sm leading-6 text-[#6a8195]">{step.copy}</p></div>
          </div>)}
        </div>
      </div></Reveal>
    </div>
  </section>;
}

function StaticApex() {
  const particles = Array.from({ length: 42 }, (_, i) => {
    const angle = (i / 42) * Math.PI * 2;
    const radius = 44 + (i % 4) * 3;
    const style = { left: `${50 + Math.cos(angle) * radius}%`, top: `${50 + Math.sin(angle) * radius}%`, animationDelay: `${-(i % 13) * .31}s` } as CSSProperties;
    return <span key={i} className="apex-particle" style={style} />;
  });
  return <section className="relative overflow-hidden px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
    <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(190,228,251,.62),rgba(239,248,255,.3)_42%,transparent_72%)]" />
    <div className="mx-auto grid max-w-6xl items-center gap-12 rounded-[2rem] border border-white/80 bg-white/45 px-6 py-12 shadow-[0_28px_80px_-60px_rgba(40,104,150,.35)] backdrop-blur-xl md:grid-cols-[.9fr_1.1fr] md:px-12 md:py-14">
      <Reveal><div><Eyebrow>A project in the making</Eyebrow>
        <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-.075em] text-[#173b5b] sm:text-5xl">Something is <span className="font-serif font-normal italic text-[#438fc9]">taking shape.</span></h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-[#607a91]">A small glimpse of a bigger idea. Static Apex is being shaped quietly — more when the time is right.</p>
      </div></Reveal>
      <Reveal delay={.08}><div className="flex flex-col items-center justify-center py-4">
        <div className="apex-orb" aria-label="Animated blue particle circle with Static Apex at its centre">
          <div className="apex-orb-halo" /><div className="apex-orb-wave" /><div className="apex-orb-core" />
          <div className="apex-orb-particles" aria-hidden="true">{particles}</div>
          <div className="apex-orb-label"><span>STATIC</span><strong>APEX</strong></div>
        </div>
        <p className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-[#438fc9]"><span className="h-1.5 w-1.5 rounded-full bg-[#438fc9] shadow-[0_0_0_4px_rgba(67,143,201,.12)]" /> Coming soon</p>
      </div></Reveal>
    </div>
  </section>;
}

function YouTubeSection() {
  return <section className="px-6 py-20 sm:px-10 lg:px-12">
    <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
      <Reveal><div><Eyebrow>Find me online</Eyebrow><h2 className="max-w-md font-display text-4xl font-semibold leading-[1.08] tracking-[-.07em] text-[#173b5b] sm:text-5xl">A little more beyond this page<span className="text-[#438fc9]">.</span></h2><p className="mt-5 max-w-md text-sm leading-7 text-[#607a91]">You can also find me on YouTube. Visit my channel and explore what I share there.</p></div></Reveal>
      <Reveal delay={.08}><a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#d4e8f7] bg-[linear-gradient(120deg,#e5f3ff,#f8fbff_60%,#e8f4fd)] p-7 shadow-[0_24px_65px_-48px_rgba(44,102,148,.32)] transition hover:-translate-y-1 sm:p-9">
        <div aria-hidden className="absolute -right-12 -top-24 h-64 w-64 rounded-full border border-[#8bbde0]/35 transition duration-500 group-hover:scale-110" />
        <div className="relative flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/85 text-[#397fb4] shadow-sm"><Youtube size={23} /></span><ArrowUpRight size={20} className="text-[#6d9fc4] transition group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
        <div className="relative mt-10"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#6792b2]">YouTube channel</p><h3 className="mt-2 font-display text-2xl font-semibold tracking-[-.04em] text-[#214968]">@itssamarthtiwari</h3><p className="mt-2 text-sm text-[#66839a]">Visit my channel <ArrowRight size={14} className="ml-1 inline" /></p></div>
      </a></Reveal>
    </div>
  </section>;
}

function Contact() {
  return <section id="contact" className="scroll-mt-28 px-6 pb-8 pt-12 sm:px-10 lg:px-12">
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-[#244d70]/10 bg-[linear-gradient(118deg,#193b59_0%,#244d70_58%,#397da8_100%)] p-8 shadow-[0_28px_80px_-48px_rgba(27,63,93,.48)] sm:p-12 lg:p-14">
      <Reveal><div className="flex flex-col justify-between gap-9 md:flex-row md:items-end">
        <div><p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#b9ddf5]"><span className="h-1.5 w-1.5 rounded-full bg-[#b9ddf5]" /> Get in touch</p>
          <h2 className="font-display text-4xl font-semibold tracking-[-.07em] text-white sm:text-5xl">Have an idea?<br />Let’s connect<span className="text-[#b9ddf5]">.</span></h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#d0e2ef]">For a conversation, a question or an interesting idea, feel free to reach out.</p>
        </div>
        <div className="flex flex-wrap gap-3"><a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#244d70] transition hover:-translate-y-0.5 hover:bg-[#eaf5fd]"><Mail size={15} /> Email me</a>
          <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"><Youtube size={16} /> YouTube <ArrowUpRight size={13} /></a></div>
      </div></Reveal>
    </div>
    <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-1 py-7 text-xs text-[#7890a5] sm:flex-row sm:items-center sm:justify-between">
      <a href="/" className="font-display text-sm font-semibold text-[#315b7d]">Samarth Tiwari<span className="text-[#438fc9]">.</span></a>
      <span>© {new Date().getFullYear()} Samarth Tiwari</span><a href={`mailto:${CONTACT.email}`} className="transition hover:text-[#286b9f]">{CONTACT.email}</a>
    </footer>
  </section>;
}

function AboutPage() {
  const principles = [
    ['Stay curious', 'Ask questions, stay open to new perspectives and never assume there is only one way to understand something.'],
    ['Explore deeply', 'Look beyond the surface of an idea and try to understand the systems and choices behind it.'],
    ['Learn by doing', 'Turn curiosity into small experiments, thoughtful projects and practical experience.'],
  ];
  return <main id="main-content" className="min-h-screen px-6 pb-20 pt-36 sm:px-10 lg:px-12">
    <div className="mx-auto max-w-6xl"><Reveal><Eyebrow>A little about me</Eyebrow><h1 className="max-w-4xl font-display text-5xl font-semibold leading-[.98] tracking-[-.085em] text-[#173b5b] sm:text-7xl">Interested in how ideas become <span className="font-serif font-normal italic text-[#438fc9]">possibilities.</span></h1>
      <p className="mt-9 max-w-3xl text-base leading-[2] text-[#587187] sm:text-lg">I’m Samarth Tiwari, a student with a strong curiosity about artificial intelligence, technology, creativity and entrepreneurship. I like understanding how things work, exploring new tools and looking at problems from different angles.</p>
      <p className="mt-5 max-w-3xl text-base leading-[2] text-[#587187] sm:text-lg">This site is a place to collect the subjects I’m exploring, share parts of my journey and give ideas room to develop. I’m still learning, and that is an important part of the story.</p>
    </Reveal>
    <Reveal delay={.08}><div className="mt-20 border-t border-[#b7d5eb]/70 pt-10"><Eyebrow>What guides me</Eyebrow><div className="grid gap-4 md:grid-cols-3">{principles.map(([title, desc], i) => <article key={title} className="rounded-2xl border border-white/90 bg-white/70 p-7 shadow-[0_18px_45px_-34px_rgba(37,85,125,.28)]"><span className="text-[10px] font-bold tracking-[.16em] text-[#79a9ca]">0{i + 1}</span><h2 className="mt-5 font-display text-xl font-semibold text-[#214968]">{title}</h2><p className="mt-3 text-sm leading-7 text-[#6a8195]">{desc}</p></article>)}</div></div></Reveal>
    <div className="mt-16"><a href="/#contact" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#286b9f]">Get in touch <ArrowUpRight size={15} /></a></div></div>
  </main>;
}

function ThoughtsPage() {
  const icons = [BrainCircuit, Globe2, Lightbulb, Compass, Code2, Layers3];
  return <main id="main-content" className="min-h-screen px-6 pb-24 pt-36 sm:px-10 lg:px-12">
    <div className="mx-auto max-w-6xl"><Reveal><Eyebrow>Notes from a curious mind</Eyebrow><h1 className="font-display text-5xl font-semibold tracking-[-.085em] text-[#173b5b] sm:text-7xl">Areas of <span className="font-serif font-normal italic text-[#438fc9]">curiosity.</span></h1><p className="mt-7 max-w-2xl text-base leading-8 text-[#607a91]">A collection of subjects I enjoy learning about. These interests are always evolving — this page will grow as I discover new questions worth exploring.</p></Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{FOCUS_AREAS.map((area, i) => { const Icon = icons[i % icons.length]; return <Reveal key={area.title} delay={i * .05}><article className="group h-full rounded-2xl border border-white/90 bg-white/75 p-7 shadow-[0_18px_45px_-34px_rgba(37,85,125,.28)] backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white"><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9] transition group-hover:bg-[#dceefb]"><Icon size={21} strokeWidth={1.7} /></span><h2 className="mt-7 font-display text-xl font-semibold tracking-[-.035em] text-[#214968]">{area.title}</h2><p className="mt-3 text-sm leading-7 text-[#6a8195]">{area.description}</p></article></Reveal>; })}</div>
      <Reveal><div className="mt-20 rounded-[1.75rem] border border-white/90 bg-[linear-gradient(120deg,rgba(255,255,255,.9),rgba(224,242,255,.86))] p-8 sm:p-10"><Eyebrow>Always in progress</Eyebrow><h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">The best questions lead to better questions.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-[#607a91]">I’m keeping this space open for ideas, observations and things I learn along the way. More thoughtful notes will appear here as they take shape.</p></div></Reveal>
    </div>
  </main>;
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const isAbout = currentPath === '/about';
  const isThoughts = currentPath === '/thoughts';
  return <MotionConfig reducedMotion="user">
    <div className="min-h-screen overflow-hidden bg-[#f5faff] font-body text-[#173b5b]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <Header active={isAbout ? 'About' : isThoughts ? 'Thoughts' : ''} />
      {isAbout ? <AboutPage /> : isThoughts ? <ThoughtsPage /> : <main id="main-content"><Hero /><Journey /><Exploration /><Approach /><StaticApex /><YouTubeSection /><Contact /></main>}
    </div>
  </MotionConfig>;
}
