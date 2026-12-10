import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, BookOpen, Compass, Lightbulb,
  Mail, Menu, X, Youtube, Sparkles, Code2, Layers3,
} from 'lucide-react';
import { CONTACT } from '@/lib/data';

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
    <header onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }} className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7">
      <nav aria-label="Main navigation" className="mx-auto flex h-[68px] max-w-6xl items-center justify-between rounded-2xl border border-white/80 bg-white/80 px-5 shadow-[0_12px_40px_-25px_rgba(28,73,111,.28)] backdrop-blur-2xl sm:px-7">
        <a href="/" onClick={() => setOpen(false)} className="font-display text-[15px] font-bold tracking-[-.045em] text-[#173b5b]">
          Samarth Tiwari<span className="text-[#438fc9]">.</span>
        </a>
        <div className="hidden items-center gap-1 rounded-xl border border-[#deedf8] bg-[#f7fbff]/80 p-1 md:flex">
          {navigation.map(item => <a key={item.label} href={item.href}
            aria-current={active === item.label ? 'page' : undefined}\n            className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition ${active === item.label ? 'bg-white text-[#286b9f] shadow-sm' : item.label === 'Contact' ? 'bg-[#244d70] text-white hover:bg-[#286b9f]' : 'text-[#617b91] hover:bg-white hover:text-[#286b9f]'}`}>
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
          aria-current={active === item.label ? 'page' : undefined}
          className="block rounded-xl px-4 py-3.5 text-sm font-semibold text-[#355873] transition hover:bg-[#f0f8ff]">{item.label}</a>)}
      </div>}
    </header>
  );
}

function Hero() {
  return <section className="hero-scene relative isolate flex min-h-[790px] items-center overflow-hidden px-6 pb-20 pt-36 sm:px-10 lg:px-12">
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


const notebookItems = [
  { label: 'AI, thoughtfully', title: 'Understand before you use.', copy: 'Look at how a tool works, what it is good at, where it can fall short and how people remain responsible for the result.', prompt: 'What should people understand before trusting an AI tool?', icon: BrainCircuit },
  { label: 'Technology & the web', title: 'Make complexity feel clear.', copy: 'Explore how useful digital experiences bring together clear interfaces, reliable systems and thoughtful details.', prompt: 'What makes a digital experience feel effortless?', icon: Code2 },
  { label: 'Ideas & execution', title: 'Turn questions into experiments.', copy: 'Start with a real question, explore different approaches and improve an idea through learning and feedback.', prompt: 'How can a small experiment teach you something valuable?', icon: Layers3 },
];

function LearningNotebook() {
  return <section className="px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal><div className="grid gap-5 md:grid-cols-[.9fr_1.1fr] md:items-end">
        <div><Eyebrow>The learning notebook</Eyebrow><h2 className="max-w-lg font-display text-4xl font-semibold leading-[1.08] tracking-[-.07em] text-[#173b5b] sm:text-5xl">Not just topics. <span className="font-serif font-normal italic text-[#438fc9]">Better questions.</span></h2></div>
        <p className="max-w-xl text-sm leading-7 text-[#607a91]">A few ideas I want to keep exploring. These are starting points for learning, not claims of expertise or finished conclusions.</p>
      </div></Reveal>
      <div className="mt-10 grid gap-3 lg:grid-cols-3">
        {notebookItems.map((item, i) => { const Icon = item.icon; return <Reveal key={item.label} delay={i * .06}>
          <article className="learning-note-card group flex h-full flex-col rounded-[1.6rem] border border-white/90 bg-white/75 p-6 shadow-[0_18px_45px_-34px_rgba(37,85,125,.28)] transition duration-300 hover:-translate-y-1 hover:bg-white sm:p-7">
            <div className="flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[.16em] text-[#79a9ca]">{item.label}</span><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9]"><Icon size={18} /></span></div>
            <h3 className="mt-7 font-display text-xl font-semibold tracking-[-.04em] text-[#214968]">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#6a8195]">{item.copy}</p>
            <div className="mt-7 border-t border-[#d9eaf6] pt-5"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#8aa9bf]">A question to explore</p><p className="mt-2 text-sm font-medium leading-6 text-[#397fb4]">{item.prompt}</p></div>
          </article>
        </Reveal>; })}
      </div>
      <div className="mt-7"><a href="/thoughts" className="inline-flex items-center gap-2 text-sm font-semibold text-[#397fb4] transition hover:gap-3">Explore the topics behind these questions <ArrowUpRight size={15} /></a></div>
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
        <div className="apex-orb" role="img" aria-label="Animated blue particle circle with Static Apex at its centre">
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

function PageFooter() {
  return <footer className="mx-auto mt-20 flex max-w-6xl flex-col gap-3 border-t border-[#b7d5eb]/70 px-6 py-7 text-xs text-[#7890a5] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
    <a href="/" className="font-display text-sm font-semibold text-[#315b7d]">Samarth Tiwari<span className="text-[#438fc9]">.</span></a>
    <span>© {new Date().getFullYear()} Samarth Tiwari</span>
    <a href={"mailto:" + CONTACT.email} className="transition hover:text-[#286b9f]">{CONTACT.email}</a>
  </footer>;
}

function AboutPage() {
  const principles = [
    ['Stay curious', 'Ask questions, stay open to new perspectives and avoid assuming there is only one way to understand something.'],
    ['Explore deeply', 'Look beyond the surface and try to understand the systems, decisions and people behind an idea.'],
    ['Learn by doing', 'Turn curiosity into small experiments, thoughtful projects and practical experience over time.'],
  ];
  const interests = [
    ['Artificial intelligence', 'Learning how intelligent systems work and where they can be genuinely useful.'],
    ['Technology & the web', 'Exploring the tools, products and digital experiences people interact with every day.'],
    ['Ideas & entrepreneurship', 'Understanding how a useful idea can grow through research, creativity and iteration.'],
  ];
  return <>
    <main id="main-content" className="min-h-screen px-6 pb-8 pt-36 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal><Eyebrow>A little about me</Eyebrow>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[.98] tracking-[-.085em] text-[#173b5b] sm:text-7xl">Curious about what we can <span className="font-serif font-normal italic text-[#438fc9]">make possible.</span></h1>
          <p className="mt-9 max-w-3xl text-base leading-[2] text-[#587187] sm:text-lg">I’m Samarth Tiwari, a student interested in artificial intelligence, technology, creativity and entrepreneurship. I enjoy understanding how things work, exploring unfamiliar ideas and looking at problems from different angles.</p>
          <p className="mt-5 max-w-3xl text-base leading-[2] text-[#587187] sm:text-lg">I’m still at the beginning of my learning journey. This website is a place to document that process, share what I’m exploring and leave room for ideas to develop — not a finished list of achievements.</p>
        </Reveal>

        <Reveal delay={.06}><div className="mt-12 flex flex-wrap gap-2">
          {['Student', 'Always learning', 'AI & technology', 'Creative thinking'].map(tag => <span key={tag} className="rounded-full border border-[#c9e0f1] bg-white/75 px-4 py-2 text-xs font-semibold text-[#52738e]">{tag}</span>)}
        </div></Reveal>

        <Reveal delay={.08}><section className="mt-24 border-t border-[#b7d5eb]/70 pt-10">
          <Eyebrow>What interests me</Eyebrow>
          <div className="grid gap-4 md:grid-cols-3">
            {interests.map(([title, desc], i) => <article key={title} className="rounded-2xl border border-white/90 bg-white/75 p-7 shadow-[0_18px_45px_-34px_rgba(37,85,125,.28)]">
              <span className="font-display text-xs font-semibold tracking-[.16em] text-[#79a9ca]">0{i + 1}</span>
              <h2 className="mt-5 font-display text-xl font-semibold tracking-[-.035em] text-[#214968]">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#6a8195]">{desc}</p>
            </article>)}
          </div>
        </section></Reveal>

        <Reveal delay={.1}><section className="mt-24">
          <div className="grid gap-6 md:grid-cols-[.8fr_1.2fr] md:items-start">
            <div><Eyebrow>What guides me</Eyebrow><h2 className="max-w-sm font-display text-4xl font-semibold leading-[1.08] tracking-[-.07em] text-[#173b5b] sm:text-5xl">A mindset of <span className="font-serif font-normal italic text-[#438fc9]">progress.</span></h2></div>
            <div className="divide-y divide-[#b7d5eb]/70 border-y border-[#b7d5eb]/70">
              {principles.map(([title, desc], i) => <article key={title} className="grid gap-3 py-6 sm:grid-cols-[52px_1fr] sm:gap-5">
                <span className="font-display text-sm font-semibold text-[#8bb8d8]">0{i + 1}</span>
                <div><h3 className="font-display text-lg font-semibold text-[#214968]">{title}</h3><p className="mt-2 max-w-xl text-sm leading-7 text-[#6a8195]">{desc}</p></div>
              </article>)}
            </div>
          </div>
        </section></Reveal>

        <Reveal><section className="mt-24 rounded-[2rem] border border-white/90 bg-[linear-gradient(120deg,rgba(255,255,255,.92),rgba(224,242,255,.88))] p-8 shadow-[0_24px_70px_-54px_rgba(40,104,150,.3)] sm:p-11">
          <Eyebrow>The journey is ongoing</Eyebrow>
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div><h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-[-.06em] text-[#173b5b] sm:text-4xl">There’s a lot left to learn. That’s the exciting part.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-[#607a91]">I’m focused on staying curious, building a stronger understanding and sharing useful things as I go.</p></div>
            <a href="/thoughts" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#286b9f]">Read my thoughts <ArrowUpRight size={15} /></a>
          </div>
        </section></Reveal>
      </div>
    </main>
    <PageFooter />
  </>;
}

function ThoughtsPage() {
  const themes = [
    { number: '01', title: 'Artificial intelligence', question: 'How can intelligent tools help people think, learn and create?', detail: 'I’m interested in understanding the ideas behind AI, its practical uses and the responsibility that comes with building and using it.' },
    { number: '02', title: 'Technology & the web', question: 'What makes a digital product genuinely useful?', detail: 'From interfaces to the systems behind them, I like exploring how thoughtful technology can make everyday experiences clearer and better.' },
    { number: '03', title: 'Creative thinking', question: 'What happens when different ideas meet?', detail: 'New perspectives often come from connecting subjects, questioning assumptions and looking at familiar problems in a different way.' },
    { number: '04', title: 'Entrepreneurship', question: 'How does a small idea become something meaningful?', detail: 'I’m curious about the process of spotting problems, understanding people and improving an idea through feedback and iteration.' },
    { number: '05', title: 'Learning & growth', question: 'How do we turn information into real understanding?', detail: 'I’m exploring ways to learn more deliberately: asking better questions, building foundations and reflecting on what I discover.' },
    { number: '06', title: 'The future', question: 'Which possibilities are worth preparing for today?', detail: 'I enjoy thinking about how emerging ideas might shape the way we work, communicate and solve problems — while staying grounded in what we know.' },
  ];
  return <>
    <main id="main-content" className="min-h-screen px-6 pb-8 pt-36 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal><Eyebrow>Notes from a curious mind</Eyebrow>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[.98] tracking-[-.085em] text-[#173b5b] sm:text-7xl">Ideas worth <span className="font-serif font-normal italic text-[#438fc9]">thinking about.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#607a91]">This is my space for questions, observations and subjects I want to understand better. These aren’t expert takes or finished essays — they’re directions I’m exploring as I learn.</p>
        </Reveal>

        <Reveal delay={.06}><div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-y border-[#b7d5eb]/70 py-5">
          <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#7895aa]">Current thinking themes</span>
          <span className="text-xs font-medium text-[#7895aa]">A living collection · Updated as I learn</span>
        </div></Reveal>

        <div className="mt-3 divide-y divide-[#b7d5eb]/70">
          {themes.map((theme, i) => <Reveal key={theme.number} delay={i * .035}>
            <article className="grid gap-4 py-8 sm:grid-cols-[58px_1fr_1.05fr] sm:gap-7 sm:py-10">
              <span className="font-display text-sm font-semibold text-[#8bb8d8]">{theme.number}</span>
              <div><h2 className="font-display text-xl font-semibold tracking-[-.04em] text-[#214968] sm:text-2xl">{theme.title}</h2><p className="mt-3 max-w-sm text-sm font-medium leading-6 text-[#397fb4]">{theme.question}</p></div>
              <p className="max-w-lg text-sm leading-7 text-[#6a8195]">{theme.detail}</p>
            </article>
          </Reveal>)}
        </div>

        <Reveal><section className="mt-16 rounded-[2rem] border border-white/90 bg-[linear-gradient(120deg,rgba(255,255,255,.92),rgba(224,242,255,.88))] p-8 shadow-[0_24px_70px_-54px_rgba(40,104,150,.3)] sm:p-11">
          <Eyebrow>More to come</Eyebrow>
          <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-[-.06em] text-[#173b5b] sm:text-4xl">Good ideas deserve more than a quick take.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#607a91]">As I learn and form clearer perspectives, I’ll use this page for longer notes and reflections. For now, these questions are a map of what I’m curious about.</p>
          <a href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#397fb4] transition hover:gap-3">A little more about me <ArrowUpRight size={15} /></a>
        </section></Reveal>
      </div>
    </main>
    <PageFooter />
  </>;
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const isAbout = currentPath === '/about';
  const isThoughts = currentPath === '/thoughts';

  useEffect(() => {
    const page = isAbout
      ? { title: 'About — Samarth Tiwari', description: 'Learn more about Samarth Tiwari, a student curious about AI, technology, creativity and learning.', path: '/about' }
      : isThoughts
        ? { title: 'Thoughts — Samarth Tiwari', description: 'Questions and ideas Samarth Tiwari is exploring across AI, technology, creativity and learning.', path: '/thoughts' }
        : { title: 'Samarth Tiwari — Curious by Nature', description: 'Meet Samarth Tiwari — curious about artificial intelligence, technology, creativity and the ideas shaping how we learn and create.', path: '/' };
    const canonicalUrl = `https://samarthtiwari.com${page.path}`;
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', page.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', page.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', page.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', page.description);
  }, [isAbout, isThoughts]);

  return <MotionConfig reducedMotion="user">
    <div className="portfolio-shell min-h-screen font-body text-[#173b5b]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <Header active={isAbout ? 'About' : isThoughts ? 'Thoughts' : ''} />
      {isAbout ? <AboutPage /> : isThoughts ? <ThoughtsPage /> : <main id="main-content"><Hero /><Journey /><Exploration /><Approach /><LearningNotebook /><StaticApex /><YouTubeSection /><Contact /></main>}
    </div>
  </MotionConfig>;
}
