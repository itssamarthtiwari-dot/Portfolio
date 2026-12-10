import { useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, BrainCircuit, Compass, Lightbulb, Mail, Menu, X, Youtube } from 'lucide-react';
import { CONTACT, FOCUS_AREAS } from '@/lib/data';

const nav = [{ label: 'About', href: '#about' }, { label: "What I'm up to", href: '#currently' }, { label: 'Interests', href: '#interests' }];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .62, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-white/90 bg-white/80 px-5 shadow-[0_12px_40px_-25px_rgba(35,91,145,.35)] backdrop-blur-2xl sm:px-7">
      <a href="#home" className="font-display text-[15px] font-semibold tracking-tight text-[#153b62]">Samarth Tiwari<span className="text-[#438fe2]">.</span></a>
      <div className="hidden items-center gap-8 md:flex">{nav.map(n => <a key={n.href} href={n.href} className="text-[13px] font-medium text-[#42617e] transition hover:text-[#176dc4]">{n.label}</a>)}<a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[#176fc4] px-5 py-2.5 text-xs font-semibold text-white">Get in touch <ArrowUpRight size={14}/></a></div>
      <button onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9e9f8] text-[#153b62] md:hidden">{open ? <X size={19}/> : <Menu size={19}/>}</button>
    </nav>
    {open && <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden">{nav.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-[#e5f0fa] py-4 text-base font-medium text-[#244b70]">{n.label}</a>)}<a href="#contact" onClick={() => setOpen(false)} className="mt-4 block rounded-full bg-[#176fc4] px-5 py-3 text-center text-sm font-semibold text-white">Get in touch</a></div>}
  </header>;
}

function Hero() {
  return <section id="home" className="relative isolate flex min-h-[94svh] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12">
    <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_16%_16%,rgba(173,216,255,.72),transparent_48%),radial-gradient(ellipse_at_86%_70%,rgba(207,233,255,.9),transparent_46%),linear-gradient(135deg,#f8fcff,#eaf5ff_50%,#f7fbff)]"/>
    <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
      <div className="relative z-10">
        <Reveal><div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white bg-white/70 px-4 py-2 text-[11px] font-semibold text-[#3976aa] shadow-sm"><span className="h-2 w-2 rounded-full bg-[#4d9be6]"/> Curious mind · Always learning</div></Reveal>
        <Reveal delay={.06}><h1 className="font-display text-[clamp(3.5rem,8vw,6.8rem)] font-semibold leading-[.94] tracking-[-.075em] text-[#153b62]">Hey, I'm Samarth<span className="text-[#438fe2]">.</span><br/><span className="font-serif font-normal italic tracking-[-.055em] text-[#438fe2]">Curious by nature.</span></h1></Reveal>
        <Reveal delay={.12}><p className="mt-7 max-w-xl text-[clamp(1rem,1.5vw,1.18rem)] leading-[1.85] text-[#496985]">I'm interested in artificial intelligence, technology and the ideas shaping how we live, learn and create. I enjoy exploring how things work and sharing what I discover along the way.</p></Reveal>
        <Reveal delay={.18}><div className="mt-9 flex flex-wrap gap-3"><a href="#about" className="inline-flex items-center gap-2 rounded-full bg-[#176fc4] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200/60 transition hover:-translate-y-0.5">More about me <ArrowUpRight size={16}/></a><a href="#currently" className="inline-flex items-center gap-2 rounded-full border border-[#b9d8f2] bg-white/65 px-6 py-3.5 text-sm font-semibold text-[#28577f] hover:bg-white">What I'm up to <ArrowDown size={15}/></a></div></Reveal>
        <Reveal delay={.24}><div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#9fc8eb]/45 pt-6 text-[10px] font-semibold uppercase tracking-[.2em] text-[#6486a3]"><span>Artificial intelligence</span><span>Technology</span><span>Creative thinking</span></div></Reveal>
      </div>
      <Reveal delay={.16} className="relative mx-auto w-full max-w-[430px]">
        <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border border-white bg-[radial-gradient(circle_at_50%_38%,#fff,rgba(220,239,255,.94)_58%,rgba(185,220,250,.8))] shadow-[0_35px_90px_-45px_rgba(43,104,157,.35)]">
          <div aria-hidden className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(75,145,205,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(75,145,205,.12)_1px,transparent_1px)] [background-size:36px_36px]"/>
          <div aria-hidden className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#70aee0]/35"/>
          <div aria-hidden className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white shadow-[0_0_55px_rgba(72,151,218,.2)]"/>
          <span className="absolute inset-0 flex items-center justify-center font-display text-[clamp(12rem,26vw,17rem)] font-semibold leading-none tracking-[-.14em] text-transparent [-webkit-text-stroke:2px_rgba(40,112,174,.62)]">S</span>
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white bg-white/70 px-4 py-3 backdrop-blur-xl"><div><p className="text-[9px] font-bold uppercase tracking-[.22em] text-[#6090b8]">A little about me</p><p className="mt-1 font-display text-base font-semibold text-[#214d73]">Learn · Explore · Create</p></div><BrainCircuit className="text-[#438fe2]" size={25}/></div>
        </div>
      </Reveal>
    </div>
  </section>;
}

function About() {
  return <section id="about" className="px-6 py-24 sm:px-10 sm:py-32 lg:px-12"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_.85fr] lg:gap-20">
    <Reveal><p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">A little introduction</p><h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-.06em] text-[#173e64] sm:text-5xl">Interested in how the world <span className="font-serif font-normal italic text-[#438fe2]">works.</span></h2><div className="mt-7 max-w-xl space-y-5 text-[15px] leading-[1.9] text-[#56738d]"><p>I'm Samarth Tiwari. I'm curious about the intersection of artificial intelligence, technology, creativity and entrepreneurship.</p><p>I enjoy learning new concepts, exploring tools and understanding how thoughtful ideas can make everyday experiences better.</p><p>This space is a simple introduction to who I am and the things I enjoy learning about.</p></div></Reveal>
    <Reveal delay={.12} className="self-center"><div className="rounded-[2rem] border border-white bg-[linear-gradient(145deg,rgba(255,255,255,.96),rgba(224,241,255,.9))] p-8 shadow-[0_25px_70px_-45px_rgba(43,104,157,.32)] sm:p-10"><p className="text-[9px] font-bold uppercase tracking-[.26em] text-[#6b9bc2]">A simple philosophy</p><p className="mt-7 font-display text-3xl font-semibold leading-tight tracking-[-.045em] text-[#1c4a73] sm:text-4xl">Stay curious.<br/><span className="font-serif font-normal italic text-[#438fe2]">Keep discovering.</span></p><p className="mt-6 text-sm leading-[1.85] text-[#63809a]">Ask questions, stay open to learning and appreciate the process of figuring things out.</p><div className="mt-9 border-t border-[#b8d7ef]/60 pt-5 text-[9px] font-semibold uppercase tracking-[.22em] text-[#7c9bb6]">Curiosity · Learning · Perspective</div></div></Reveal>
  </div></section>;
}

function Currently() {
  return <section id="currently" className="relative overflow-hidden px-6 py-24 sm:px-10 sm:py-28 lg:px-12"><div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#eaf5ff,#f6fbff_48%,#e4f2ff)]"/><div className="mx-auto max-w-6xl">
    <Reveal><p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">Around the web</p><div className="flex flex-wrap items-end justify-between gap-5"><h2 className="font-display text-4xl font-semibold tracking-[-.06em] text-[#173e64] sm:text-5xl">What I'm up to<span className="text-[#438fe2]">.</span></h2><p className="max-w-sm text-sm leading-7 text-[#64819a]">Follow along with what I share and the topics I'm exploring.</p></div></Reveal>
    <div className="mt-10 grid gap-4 md:grid-cols-2"><Reveal><a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="group flex h-full items-center gap-5 rounded-[1.75rem] border border-white bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 sm:p-8"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f2ff] text-[#287ec4]"><Youtube size={27}/></span><span className="min-w-0 flex-1"><span className="block text-[9px] font-bold uppercase tracking-[.22em] text-[#7b9bb7]">YouTube</span><span className="mt-1 block font-display text-xl font-semibold text-[#214d73]">Samarth Tiwari</span><span className="mt-1 block text-xs text-[#6d8ba5]">Videos and things I share.</span></span><ArrowUpRight size={19} className="text-[#77a9d2] transition group-hover:-translate-y-1 group-hover:translate-x-1"/></a></Reveal>
    <Reveal delay={.08}><div className="flex h-full items-center gap-5 rounded-[1.75rem] border border-white bg-white/65 p-6 sm:p-8"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f2ff] text-[#287ec4]"><Lightbulb size={26}/></span><span><span className="block text-[9px] font-bold uppercase tracking-[.22em] text-[#7b9bb7]">Curiosity, lately</span><span className="mt-1 block font-display text-xl font-semibold text-[#214d73]">AI & technology</span><span className="mt-1 block text-xs text-[#6d8ba5]">Learning, exploring and understanding new ideas.</span></span></div></Reveal></div>
  </div></section>;
}

function Interests() {
  const icons = [BrainCircuit, Compass, Lightbulb, Compass, Lightbulb, BrainCircuit];
  return <section id="interests" className="px-6 py-24 sm:px-10 sm:py-32 lg:px-12"><div className="mx-auto max-w-6xl"><Reveal><p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">Things I find interesting</p><h2 className="max-w-2xl font-display text-4xl font-semibold tracking-[-.06em] text-[#173e64] sm:text-5xl">A few areas that keep me curious<span className="text-[#438fe2]">.</span></h2></Reveal>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{FOCUS_AREAS.map((area, i) => { const Icon = icons[i % icons.length]; return <Reveal key={area.title} delay={i * .04}><article className="h-full rounded-[1.6rem] border border-[#dcecf9] bg-white/80 p-6 transition hover:-translate-y-1 hover:border-[#b8d9f4] hover:shadow-lg sm:p-7"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5ff] text-[#438fe2]"><Icon size={21}/></span><span className="font-mono text-[10px] tracking-widest text-[#9bb6cd]">{area.glyph}</span></div><h3 className="mt-6 font-display text-xl font-semibold text-[#214d73]">{area.title}</h3><p className="mt-2 text-sm leading-7 text-[#6a879f]">{area.description}</p></article></Reveal>; })}</div>
  </div></section>;
}

function Contact() {
  return <section id="contact" className="px-6 pb-12 pt-8 sm:px-10 lg:px-12"><div className="mx-auto max-w-6xl rounded-[2.25rem] border border-white bg-[radial-gradient(ellipse_at_85%_15%,rgba(167,213,250,.8),transparent_45%),linear-gradient(135deg,#e7f4ff,#f8fcff_60%,#eaf5ff)] p-8 shadow-[0_25px_70px_-45px_rgba(43,104,157,.35)] sm:p-12 lg:p-16"><Reveal><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">Say hello</p><div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><h2 className="font-display text-4xl font-semibold tracking-[-.06em] text-[#173e64] sm:text-6xl">Let's connect<span className="text-[#438fe2]">.</span></h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#64819a]">Have something interesting to share or discuss? I'd be happy to hear from you.</p></div><div className="flex flex-wrap gap-3"><a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 rounded-full bg-[#176fc4] px-6 py-3.5 text-sm font-semibold text-white"><Mail size={16}/> Email me</a><a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#b9d8f2] bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#28577f]"><Youtube size={16}/> YouTube</a></div></div></Reveal></div><footer className="mx-auto flex max-w-6xl flex-col gap-3 px-1 pt-8 text-xs text-[#7894ad] sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Samarth Tiwari</span><span>Curious by nature. Always learning.</span></footer></section>;
}

export default function App() {
  return <MotionConfig reducedMotion="user"><div className="min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f8fcff_0%,#eaf5ff_48%,#f6fbff_100%)] font-body text-[#173e64]"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a><Header/><main id="main-content"><Hero/><About/><Currently/><Interests/><Contact/></main></div></MotionConfig>;
}
