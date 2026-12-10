import { useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, BrainCircuit, Compass, Lightbulb, Mail, Menu, X, Youtube, Globe2, Code2 } from 'lucide-react';
import { CONTACT, FOCUS_AREAS } from '@/lib/data';

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Interests', href: '#interests' },
  { label: 'Contact', href: '#contact' },
];

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7">
      <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border border-white/80 bg-white/85 px-5 shadow-[0_10px_35px_-24px_rgba(28,73,111,.28)] backdrop-blur-xl sm:px-7">
        <a href="#home" onClick={closeMenu} className="font-display text-sm font-bold tracking-[-.03em] text-[#173b5b]">
          Samarth Tiwari<span className="text-[#3987c8]">.</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => <a key={item.href} href={item.href} className="text-[13px] font-medium text-[#587087] transition hover:text-[#176fc4]">{item.label}</a>)}
          <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-[#1e659e] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#174f7d]">Get in touch <ArrowUpRight size={14} /></a>
        </div>
        <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#d8e8f5] text-[#244d6d] md:hidden">
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {menuOpen && (
        <div id="mobile-menu" className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden">
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={closeMenu} className="block border-b border-[#e8f0f7] px-2 py-3.5 text-sm font-medium text-[#355873] last:border-0">{item.label}</a>)}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[min(820px,100svh)] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_40%,rgba(177,219,249,.48),transparent_38%),linear-gradient(125deg,#fff_0%,#f4faff_48%,#e8f5ff_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-[#b9d8ef] to-transparent" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.12fr_.88fr] lg:gap-20">
        <div>
          <Reveal><p className="mb-7 text-[11px] font-semibold uppercase tracking-[.2em] text-[#3d83b8]">Personal website</p></Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-[clamp(3.6rem,8vw,6.8rem)] font-semibold leading-[.94] tracking-[-.08em] text-[#173b5b]">
              Hello, I'm<br />Samarth<span className="text-[#3987c8]">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-[560px] text-base leading-[1.85] text-[#526d84] sm:text-lg">
              I’m curious about artificial intelligence, technology and creative problem-solving. I enjoy learning how things work and exploring ideas that can make a useful difference.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#about" className="inline-flex items-center gap-2 rounded-xl bg-[#1e659e] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-15px_rgba(30,101,158,.65)] transition hover:-translate-y-0.5 hover:bg-[#174f7d]">About me <ArrowUpRight size={15} /></a>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/70 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:bg-white">Contact <Mail size={15} /></a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-2 border-t border-[#b7d5eb]/70 pt-5 text-[11px] font-medium text-[#6b8499]">
              <span>Artificial intelligence</span><span>Technology</span><span>Creative thinking</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12} className="mx-auto w-full max-w-[420px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-[linear-gradient(145deg,rgba(255,255,255,.92),rgba(220,239,253,.94))] p-7 shadow-[0_30px_80px_-52px_rgba(34,91,137,.35)] sm:p-9">
            <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#83b8df]/25" />
            <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#83b8df]/30" />
            <div className="relative flex items-center justify-between border-b border-[#b9d7ec]/70 pb-5">
              <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#6686a0]">Areas of curiosity</span>
              <span className="h-2 w-2 rounded-full bg-[#4b9bd4]" />
            </div>
            <div className="relative py-9">
              <div className="font-display text-[clamp(8rem,19vw,12rem)] font-semibold leading-[.82] tracking-[-.12em] text-[#2f79b4]">S<span className="text-[#8bc3e9]">.</span></div>
              <p className="mt-5 max-w-[240px] text-sm leading-6 text-[#58758d]">Exploring ideas across technology, creativity and learning.</p>
            </div>
            <div className="relative flex items-center justify-between border-t border-[#b9d7ec]/70 pt-5">
              <span className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#6b8ba5]">Samarth Tiwari</span>
              <span className="text-[10px] text-[#8aa4b9]">India</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <Reveal>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-[#438fc9]">About</p>
          <h2 className="max-w-sm font-display text-4xl font-semibold leading-[1.08] tracking-[-.065em] text-[#173b5b] sm:text-5xl">A curious mind with a love for <span className="font-serif font-normal italic text-[#3987c8]">ideas.</span></h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="max-w-2xl space-y-5 text-[15px] leading-[1.9] text-[#587187]">
            <p>I’m Samarth Tiwari. My interests sit around artificial intelligence, technology, creativity and entrepreneurship.</p>
            <p>I like understanding how things work, exploring new tools and looking at problems from different angles. I’m interested in the space where thoughtful ideas meet practical possibilities.</p>
            <p>This website is a concise introduction to me and the subjects I enjoy exploring.</p>
            <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#2675ad] transition hover:gap-3">Find me on YouTube <ArrowUpRight size={15} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Interests() {
  const icons = [BrainCircuit, Globe2, Lightbulb, Compass, Code2];
  return (
    <section id="interests" className="relative px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#edf7ff_0%,#f8fbff_55%,#e8f4fd_100%)]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-[#438fc9]">Interests</p><h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-[#173b5b] sm:text-5xl">What I’m interested in<span className="text-[#3987c8]">.</span></h2></div>
            <p className="max-w-xs text-sm leading-6 text-[#6b8499]">A few subjects I enjoy learning about.</p>
          </div>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS_AREAS.map((area, index) => {
            const Icon = icons[index % icons.length];
            return <Reveal key={area.title} delay={index * 0.04}>
              <article className="group h-full rounded-2xl border border-white bg-white/75 p-6 shadow-[0_12px_35px_-28px_rgba(37,85,125,.22)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_45px_-30px_rgba(37,85,125,.25)]">
                <Icon size={21} strokeWidth={1.7} className="text-[#438fc9]" />
                <h3 className="mt-6 font-display text-lg font-semibold tracking-[-.03em] text-[#214968]">{area.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6a8195]">{area.description}</p>
              </article>
            </Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 pb-8 pt-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/90 bg-[linear-gradient(120deg,#e5f3ff,#f8fbff_60%,#e8f4fd)] p-8 sm:p-12 lg:p-14">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-[#438fc9]">Contact</p><h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-[#173b5b] sm:text-5xl">Let’s connect<span className="text-[#3987c8]">.</span></h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#607a91]">For a conversation, a question or an interesting idea, feel free to reach out.</p></div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 rounded-xl bg-[#1e659e] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#174f7d]"><Mail size={15} /> Email</a>
              <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:bg-white"><Youtube size={16} /> YouTube <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </Reveal>
      </div>
      <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-1 py-7 text-xs text-[#7890a5] sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="font-display text-sm font-semibold text-[#315b7d]">Samarth Tiwari<span className="text-[#3987c8]">.</span></a>
        <span>© {new Date().getFullYear()} Samarth Tiwari</span>
        <a href="mailto:getsamarthtiwari@gmail.com" className="transition hover:text-[#1e659e]">getsamarthtiwari@gmail.com</a>
      </footer>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-hidden bg-[#f8fbff] font-body text-[#173b5b]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <Header />
        <main id="main-content"><Hero /><About /><Interests /><Contact /></main>
      </div>
    </MotionConfig>
  );
}
