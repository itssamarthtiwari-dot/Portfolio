import { useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, BrainCircuit, Compass, Lightbulb, Mail, Menu, X,
  Youtube, Sparkles, Globe2, BookOpen, Code2, WandSparkles, MessageCircle,
} from 'lucide-react';
import { CONTACT, FOCUS_AREAS } from '@/lib/data';

const nav = [
  { label: 'About', href: '#about' },
  { label: 'Interests', href: '#interests' },
  { label: 'Around the web', href: '#around-the-web' },
];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
      <nav aria-label="Main navigation" className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between rounded-full border border-white/90 bg-white/80 px-5 shadow-[0_14px_45px_-28px_rgba(35,91,145,.4)] backdrop-blur-2xl sm:px-7">
        <a href="#home" onClick={close} className="group inline-flex items-center gap-3 font-display text-[15px] font-semibold tracking-tight text-[#153b62]">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(145deg,#dff2ff,#a9d8f8)] text-lg font-bold text-[#1c5685] shadow-[0_7px_18px_rgba(55,133,190,.15)]">S<span className="-ml-1 text-[#438fe2]">.</span></span>
          Samarth Tiwari
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {nav.map((item) => <a key={item.href} href={item.href} className="text-[12px] font-semibold text-[#55718a] transition hover:text-[#176dc4]">{item.label}</a>)}
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[#176fc4] px-5 py-3 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(23,111,196,.2)] transition hover:-translate-y-0.5 hover:bg-[#105da8]">Let's talk <ArrowUpRight size={14} /></a>
        </div>
        <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" className="grid h-10 w-10 place-items-center rounded-full border border-[#d9e9f8] text-[#153b62] transition hover:bg-[#edf7ff] md:hidden">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      {open && (
        <div id="mobile-navigation" className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden">
          {nav.map((item) => <a key={item.href} href={item.href} onClick={close} className="block border-b border-[#e5f0fa] py-4 text-sm font-semibold text-[#244b70]">{item.label}</a>)}
          <a href="#contact" onClick={close} className="mt-4 block rounded-full bg-[#176fc4] px-5 py-3 text-center text-sm font-semibold text-white">Let's talk</a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[min(900px,100svh)] items-center overflow-hidden px-6 pb-16 pt-32 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_18%,rgba(180,222,255,.72),transparent_42%),radial-gradient(ellipse_at_88%_75%,rgba(199,229,255,.8),transparent_43%),linear-gradient(125deg,#fff_0%,#f2f9ff_42%,#e5f3ff_72%,#f9fcff_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[.22] [background-image:radial-gradient(#75a9d2_0.65px,transparent_0.65px)] [background-size:22px_22px] [mask-image:linear-gradient(90deg,transparent,black,transparent)]" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.06fr_.94fr] lg:gap-16">
        <div className="relative z-10">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/75 px-4 py-2 text-[9px] font-bold uppercase tracking-[.2em] text-[#3976aa] shadow-[0_8px_25px_rgba(55,115,160,.08)]">
              <Sparkles size={13} className="text-[#438fe2]" /> A little about me
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="max-w-[760px] font-display text-[clamp(3.55rem,8.2vw,7rem)] font-semibold leading-[.91] tracking-[-.085em] text-[#153b62]">
              Hey, I'm<br />Samarth<span className="text-[#438fe2]">.</span>
              <span className="mt-3 block font-serif text-[.72em] font-normal italic leading-[1.05] tracking-[-.055em] text-[#438fe2]">Curious by nature.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.13}>
            <p className="mt-7 max-w-[570px] text-[clamp(1rem,1.5vw,1.15rem)] leading-[1.9] text-[#496985]">
              I’m interested in artificial intelligence, technology and the ideas shaping how we learn, create and solve problems. I like exploring how things work, asking questions and sharing what I discover.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#around-the-web" className="inline-flex items-center gap-3 rounded-full bg-[#176fc4] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-14px_rgba(23,111,196,.65)] transition hover:-translate-y-0.5 hover:bg-[#105da8]">Find me online <ArrowUpRight size={16} /></a>
              <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-[#b9d8f2] bg-white/65 px-6 py-3.5 text-sm font-semibold text-[#28577f] transition hover:border-[#8fc0e7] hover:bg-white">Get to know me <ArrowDown size={15} /></a>
            </div>
          </Reveal>
          <Reveal delay={0.27}>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#9fc8eb]/50 pt-6 text-[9px] font-bold uppercase tracking-[.19em] text-[#6486a3]">
              <span>AI & emerging tech</span><span>Creative thinking</span><span>Learning</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="relative mx-auto w-full max-w-[475px]">
          <div className="relative aspect-[.91/1] overflow-hidden rounded-[2.35rem] border border-white/90 bg-[radial-gradient(circle_at_48%_35%,#fff_0%,#e7f5ff_48%,#c4e4fb_100%)] p-5 shadow-[0_35px_90px_-45px_rgba(43,104,157,.42)] sm:p-7">
            <div aria-hidden className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(75,145,205,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(75,145,205,.13)_1px,transparent_1px)] [background-size:34px_34px]" />
            <div className="relative flex items-center justify-between"><span className="text-[9px] font-bold uppercase tracking-[.24em] text-[#6090b8]">Personal profile / 01</span><span className="h-2 w-2 rounded-full bg-[#63a9e3] shadow-[0_0_0_5px_rgba(99,169,227,.13)]" /></div>
            <div className="relative flex h-[78%] items-center justify-center">
              <motion.div aria-hidden className="absolute aspect-square h-[82%] rounded-full border border-[#70aee0]/45" animate={{ rotate: 360 }} transition={{ duration: 48, repeat: Infinity, ease: 'linear' }} />
              <motion.div aria-hidden className="absolute aspect-square h-[67%] rounded-[38%] border border-[#70aee0]/40" animate={{ rotate: -360 }} transition={{ duration: 58, repeat: Infinity, ease: 'linear' }} />
              <div aria-hidden className="absolute aspect-square h-[51%] rounded-full border border-white/90 bg-white/20 shadow-[0_0_70px_rgba(72,151,218,.25)]" />
              <span className="select-none font-display text-[clamp(13rem,27vw,18rem)] font-semibold leading-none tracking-[-.16em] text-transparent [-webkit-text-stroke:2px_rgba(40,112,174,.55)]">S</span>
              <span className="absolute bottom-[8%] right-[5%] rounded-full border border-white/90 bg-white/80 px-4 py-2.5 text-[8px] font-bold uppercase tracking-[.18em] text-[#3976aa] shadow-sm">Learn · Explore · Create</span>
            </div>
            <div className="relative flex items-center justify-between border-t border-[#9fc8eb]/55 pt-4"><span className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#6b91b2]">Samarth Tiwari</span><span className="text-[9px] text-[#7b9bb7]">Personal website</span></div>
          </div>
          <div className="absolute -bottom-4 -left-4 hidden items-center gap-3 rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-[0_15px_35px_rgba(39,77,108,.13)] sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e8f5ff] text-[#438fe2]"><Lightbulb size={18} /></span>
            <span><span className="block text-[8px] font-bold uppercase tracking-[.18em] text-[#7b9bb7]">A simple reminder</span><strong className="mt-0.5 block text-xs text-[#214d73]">Stay curious.</strong></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SocialPresence() {
  return (
    <section id="around-the-web" className="relative px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,rgba(229,243,255,.9),rgba(248,252,255,.88)_52%,rgba(222,240,255,.9))]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div><p className="mb-4 text-[9px] font-bold uppercase tracking-[.3em] text-[#438fe2]">Around the web</p><h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-[#173e64] sm:text-5xl">Find me online<span className="text-[#438fe2]">.</span></h2></div>
            <p className="max-w-sm text-sm leading-7 text-[#64819a]">A place to follow along with what I share and the topics I enjoy exploring.</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="group mt-10 flex flex-col gap-6 rounded-[2rem] border border-white/90 bg-white/80 p-6 shadow-[0_22px_65px_-45px_rgba(43,104,157,.3)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-42px_rgba(43,104,157,.35)] sm:flex-row sm:items-center sm:p-8">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[1.35rem] bg-[#e8f4ff] text-[#287ec4] transition group-hover:bg-[#176fc4] group-hover:text-white"><Youtube size={29} /></span>
            <span className="min-w-0 flex-1"><span className="block text-[9px] font-bold uppercase tracking-[.22em] text-[#7b9bb7]">Videos & ideas</span><span className="mt-1 block font-display text-2xl font-semibold tracking-tight text-[#214d73]">YouTube</span><span className="mt-1 block text-sm leading-6 text-[#6d8ba5]">Follow my channel for the things I create and share.</span></span>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#c7e0f4] bg-[#f7fbff] px-4 py-2.5 text-xs font-semibold text-[#3976aa] transition group-hover:border-[#176fc4] group-hover:bg-[#176fc4] group-hover:text-white sm:self-center">Visit channel <ArrowUpRight size={14} /></span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <Reveal>
          <p className="mb-4 text-[9px] font-bold uppercase tracking-[.3em] text-[#438fe2]">A little introduction</p>
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.04] tracking-[-.065em] text-[#173e64] sm:text-5xl lg:text-[3.7rem]">Interested in how the world <span className="font-serif font-normal italic text-[#438fe2]">works.</span></h2>
          <div className="mt-7 max-w-xl space-y-5 text-[15px] leading-[1.95] text-[#56738d]">
            <p>I'm Samarth Tiwari. I'm curious about artificial intelligence, technology, creativity and entrepreneurship.</p>
            <p>I enjoy learning new concepts, exploring tools and understanding how thoughtful ideas can make everyday experiences better.</p>
            <p>This site is my corner of the internet — a simple introduction to who I am, what I care about and what I’m learning along the way.</p>
          </div>
          <a href="#interests" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#2878b7] transition hover:gap-3">Explore my interests <ArrowUpRight size={16} /></a>
        </Reveal>
        <Reveal delay={0.12} className="self-center">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(145deg,rgba(255,255,255,.94),rgba(222,241,255,.9))] p-8 shadow-[0_25px_70px_-45px_rgba(43,104,157,.32)] sm:p-10">
            <div aria-hidden className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(75,145,205,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(75,145,205,.12)_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="relative"><p className="text-[9px] font-bold uppercase tracking-[.26em] text-[#6b9bc2]">The way I like to learn</p><p className="mt-7 font-display text-3xl font-semibold leading-tight tracking-[-.05em] text-[#1c4a73] sm:text-4xl">Stay curious.<br /><span className="font-serif font-normal italic text-[#438fe2]">Keep discovering.</span></p><p className="mt-6 text-sm leading-[1.85] text-[#63809a]">Ask questions, stay open to new perspectives and enjoy the process of figuring things out.</p><div className="mt-9 border-t border-[#b8d7ef]/60 pt-5 text-[9px] font-semibold uppercase tracking-[.2em] text-[#7c9bb6]">Curiosity · Learning · Perspective</div></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Interests() {
  const icons = [BrainCircuit, Globe2, Lightbulb, Compass, WandSparkles, Code2];
  return (
    <section id="interests" className="relative px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(130deg,#eaf6ff_0%,#f8fcff_48%,#e6f3ff_100%)]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-4 text-[9px] font-bold uppercase tracking-[.3em] text-[#438fe2]">What sparks my curiosity</p>
          <div className="flex flex-wrap items-end justify-between gap-5"><h2 className="max-w-2xl font-display text-4xl font-semibold tracking-[-.065em] text-[#173e64] sm:text-5xl">A few areas I keep exploring<span className="text-[#438fe2]">.</span></h2><p className="max-w-sm text-sm leading-7 text-[#64819a]">Not a list of expertise — simply subjects I find fascinating.</p></div>
        </Reveal>
        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS_AREAS.map((area, index) => {
            const Icon = icons[index % icons.length];
            return <Reveal key={area.title} delay={index * 0.045}>
              <article className="group h-full rounded-[1.65rem] border border-white/90 bg-white/75 p-6 shadow-[0_15px_45px_-38px_rgba(43,104,157,.3)] transition duration-300 hover:-translate-y-1 hover:border-[#b8d9f4] hover:bg-white hover:shadow-[0_22px_55px_-35px_rgba(43,104,157,.3)] sm:p-7">
                <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e8f4ff] text-[#438fe2] transition group-hover:bg-[#176fc4] group-hover:text-white"><Icon size={21} /></span><span className="font-mono text-[10px] tracking-widest text-[#9bb6cd]">{area.glyph}</span></div>
                <h3 className="mt-7 font-display text-xl font-semibold tracking-tight text-[#214d73]">{area.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#6a879f]">{area.description}</p>
              </article>
            </Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}

function Principles() {
  const items = [
    { title: 'Stay curious', text: 'Ask questions and look beyond the obvious.', Icon: Compass },
    { title: 'Keep learning', text: 'Treat new ideas as opportunities to grow.', Icon: BookOpen },
    { title: 'Think creatively', text: 'Connect ideas and explore different approaches.', Icon: Lightbulb },
  ];
  return (
    <section className="px-6 py-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal><div className="mb-9 max-w-2xl"><p className="mb-4 text-[9px] font-bold uppercase tracking-[.3em] text-[#438fe2]">A few guiding ideas</p><h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173e64] sm:text-4xl">How I approach the world<span className="text-[#438fe2]">.</span></h2></div></Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {items.map(({ title, text, Icon }, index) => <Reveal key={title} delay={index * 0.06}><article className="flex h-full gap-4 rounded-[1.55rem] border border-[#dcecf9] bg-white/70 p-6 sm:p-7"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e8f4ff] text-[#438fe2]"><Icon size={20} /></span><div><h3 className="font-display text-lg font-semibold text-[#214d73]">{title}</h3><p className="mt-1 text-sm leading-6 text-[#6a879f]">{text}</p></div></article></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 pb-10 pt-8 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] border border-white/90 bg-[radial-gradient(ellipse_at_85%_15%,rgba(167,213,250,.8),transparent_45%),linear-gradient(125deg,#e7f4ff,#f8fcff_60%,#eaf5ff)] p-8 shadow-[0_25px_70px_-45px_rgba(43,104,157,.35)] sm:p-12 lg:p-16">
        <Reveal>
          <p className="text-[9px] font-bold uppercase tracking-[.3em] text-[#438fe2]">Get in touch</p>
          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div><h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-[#173e64] sm:text-6xl">Let's connect<span className="text-[#438fe2]">.</span></h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#64819a]">Have an interesting idea, question or something worth sharing? Feel free to reach out.</p></div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 rounded-full bg-[#176fc4] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(23,111,196,.18)] transition hover:-translate-y-0.5 hover:bg-[#105da8]"><Mail size={16} /> Email me</a>
              <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#b9d8f2] bg-white/75 px-6 py-3.5 text-sm font-semibold text-[#28577f] transition hover:bg-white"><Youtube size={16} /> YouTube</a>
            </div>
          </div>
        </Reveal>
      </div>
      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-1 pt-8 text-xs text-[#7894ad] sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="font-display text-sm font-semibold text-[#315b7d]">Samarth Tiwari<span className="text-[#438fe2]">.</span></a>
        <span>© {new Date().getFullYear()} Samarth Tiwari. All rights reserved.</span>
        <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#557b9b] transition hover:text-[#176fc4]"><Youtube size={14} /> YouTube <ArrowUpRight size={12} /></a>
      </footer>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-hidden bg-[linear-gradient(130deg,#fff_0%,#f2f9ff_22%,#e5f3ff_48%,#eff8ff_73%,#fff_100%)] font-body text-[#173e64]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <Header />
        <main id="main-content"><Hero /><SocialPresence /><About /><Interests /><Principles /><Contact /></main>
      </div>
    </MotionConfig>
  );
}
