import { useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Layers3,
  Mail, Menu, Rocket, Sparkles, X, Youtube, ShieldCheck, Workflow,
} from 'lucide-react';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const interests = [
  { icon: BrainCircuit, title: 'Artificial intelligence', copy: 'Understanding intelligent systems and designing practical, useful applications.' },
  { icon: Code2, title: 'Software development', copy: 'Learning how reliable software is designed, built and improved.' },
  { icon: Layers3, title: 'Product thinking', copy: 'Turning a clear problem into a focused experience people can use.' },
  { icon: Rocket, title: 'Building ventures', copy: 'Exploring how strong ideas can grow into useful products.' },
];

const projects = [
  {
    number: '01',
    name: 'STATIC APEX',
    label: 'Flagship project · In development',
    description: 'A privacy-first personal AI system. Its core is designed to run locally and offline, with a carefully controlled one-way gateway for world updates.',
    tags: ['Local-first AI', 'Privacy', 'System design'],
    icon: BrainCircuit,
    tone: 'dark',
    href: '#contact',
    action: 'Discuss the project',
  },
  {
    number: '02',
    name: 'Samarth Tiwari — Portfolio',
    label: 'Personal platform · Live',
    description: 'The home for my work, experiments and learning journey — designed to evolve as I build and ship more projects.',
    tags: ['Web design', 'Frontend', 'Personal brand'],
    icon: Code2,
    tone: 'light',
    href: 'https://www.samarthtiwari.com',
    action: 'Visit website',
  },
];

const principles = [
  { title: 'Understand the problem', copy: 'Start with the reason something should exist, not just the technology.' },
  { title: 'Build with intention', copy: 'Keep the experience clear, useful and thoughtfully engineered.' },
  { title: 'Improve through testing', copy: 'Learn from what works, fix what does not and keep iterating.' },
];

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 26, filter: 'blur(5px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-65px' }} transition={{ duration: .7, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>{children}</motion.div>;
}
function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={\`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] \${dark ? 'text-blue-200' : 'text-blue-700'}\`}><span className={\`h-px w-7 \${dark ? 'bg-blue-200/70' : 'bg-blue-600/60'}\`} />{children}</p>;
}
function SectionTitle({ eyebrow, title, description, dark = false }: { eyebrow: string; title: ReactNode; description?: string; dark?: boolean }) {
  return <div className="max-w-3xl"><Eyebrow dark={dark}>{eyebrow}</Eyebrow><h2 className={\`font-display text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[.98] tracking-[-.065em] \${dark ? 'text-white' : 'text-[#111827]'}\`}>{title}</h2>{description && <p className={\`mt-6 max-w-xl text-base leading-[1.8] sm:text-lg \${dark ? 'text-white/60' : 'text-[#111827]/60'}\`}>{description}</p>}</div>;
}
function BrandMark() {
  return <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] bg-[#1D63ED] shadow-[0_8px_24px_-12px_rgba(29,99,237,.65)]"><span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.5),transparent_55%)]" /><span className="relative font-display text-xl font-bold tracking-[-.12em] text-white">S</span></span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-shell relative min-h-screen overflow-hidden bg-[#F8FAFC] text-[#111827]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <Cursor /><ScrollProgress />
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-[.12] portfolio-grain" />
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-7 sm:pt-5">
          <div className="mx-auto flex h-[66px] max-w-[1240px] items-center justify-between rounded-full border border-white/80 bg-white/80 px-4 shadow-[0_12px_40px_-25px_rgba(17,24,39,.22)] backdrop-blur-2xl sm:px-6">
            <a href="#home" className="flex items-center gap-3" aria-label="Samarth Tiwari home"><BrandMark /><span className="font-display text-[14px] font-semibold tracking-[-.02em] sm:text-[15px]">Samarth Tiwari<span className="text-[#1D63ED]">.</span></span></a>
            <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">{NAV.map(item => <a key={item.href} href={item.href} className="nav-link text-[12px] font-medium text-[#111827]/65">{item.label}</a>)}</nav>
            <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#111827] px-5 py-3 text-[11px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#1D63ED] md:inline-flex" data-cursor-label="Get in touch">Let's connect <ArrowUpRight size={14}/></a>
            <button type="button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 md:hidden">{menuOpen ? <X size={18}/> : <Menu size={18}/>}</button>
          </div>
          {menuOpen && <motion.nav initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} className="mx-auto mt-2 max-w-[1240px] rounded-[24px] border border-white bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden">{NAV.map(item=><a key={item.href} href={item.href} onClick={()=>setMenuOpen(false)} className="block border-b border-black/[.07] py-3 text-base font-medium">{item.label}</a>)}<a href="#contact" onClick={()=>setMenuOpen(false)} className="mt-4 inline-flex rounded-full bg-[#111827] px-5 py-3 text-sm font-semibold text-white">Let's connect</a></motion.nav>}
        </header>

        <main id="main-content" className="relative z-10">
          <section id="home" className="relative isolate flex min-h-[850px] items-center overflow-hidden px-5 pb-20 pt-36 sm:min-h-[800px] sm:px-8 lg:min-h-[100svh] lg:pt-32">
            <div aria-hidden className="pointer-events-none absolute inset-0"><div className="absolute inset-0 bg-[linear-gradient(115deg,#F8FAFC_0%,#F8FAFC_52%,#EAF3FF_100%)]"/><div className="hero-glow absolute -right-24 top-20 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,.25),transparent_68%)] blur-3xl"/><div className="absolute inset-0 opacity-[.13] hero-grid"/></div>
            <div className="relative mx-auto grid w-full max-w-[1160px] items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
              <div className="relative z-10">
                <Reveal><div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-blue-900/10 bg-white/75 px-4 py-2.5 text-[10px] font-semibold tracking-[.08em] text-[#111827]/65 shadow-sm backdrop-blur-xl"><span className="relative h-2 w-2 rounded-full bg-[#1D63ED]"><span className="absolute inset-0 animate-ping rounded-full bg-[#1D63ED] opacity-40"/></span><span>AI · SOFTWARE · PRODUCT BUILDING</span></div></Reveal>
                <Reveal delay={.07}><h1 className="max-w-[760px] font-display text-[clamp(3.5rem,7.5vw,7.1rem)] font-semibold leading-[.91] tracking-[-.078em] text-[#111827]">Building ideas into <span className="text-[#1D63ED]">technology.</span></h1></Reveal>
                <Reveal delay={.14}><p className="mt-7 max-w-[560px] text-[clamp(1rem,1.4vw,1.2rem)] leading-[1.8] text-[#111827]/65">I'm Samarth — exploring AI, software and product development. I turn ambitious ideas into thoughtful digital experiences and practical technology, one build at a time.</p></Reveal>
                <Reveal delay={.21}><div className="mt-9 flex flex-wrap gap-3"><a href="#work" className="magnetic-cursor-target group inline-flex items-center gap-3 rounded-full bg-[#1D63ED] px-6 py-4 text-xs font-semibold text-white shadow-[0_14px_30px_-16px_rgba(29,99,237,.7)] transition-all hover:-translate-y-1 hover:bg-[#174FC2]" data-cursor-label="Explore work">Explore my work <ArrowRight size={15} className="transition-transform group-hover:translate-x-1"/></a><a href="#about" className="magnetic-cursor-target inline-flex items-center gap-2 rounded-full border border-[#111827]/15 bg-white/65 px-6 py-4 text-xs font-semibold text-[#111827] transition-all hover:-translate-y-1 hover:border-[#1D63ED]/40">About me <ArrowDown size={14}/></a></div></Reveal>
                <Reveal delay={.28}><div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#111827]/10 pt-6 text-[10px] font-semibold uppercase tracking-[.17em] text-[#111827]/50"><span className="inline-flex items-center gap-2"><ShieldCheck size={14} className="text-[#1D63ED]"/> Privacy-first thinking</span><span className="inline-flex items-center gap-2"><Workflow size={14} className="text-[#1D63ED]"/> Learn · Build · Improve</span></div></Reveal>
              </div>
              <Reveal delay={.16} className="relative mx-auto w-full max-w-[500px]">
                <div className="hero-orbit absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,.24),transparent_68%)] blur-2xl"/>
                <motion.div whileHover={{ y: -7, rotate: .35 }} transition={{ type: 'spring', stiffness: 180, damping: 18 }} className="relative overflow-hidden rounded-[34px] border border-white/90 bg-white/65 p-4 shadow-[0_38px_100px_-48px_rgba(17,24,39,.25)] backdrop-blur-2xl sm:p-6">
                  <div className="flex items-center justify-between px-1 pb-4"><span className="text-[9px] font-bold uppercase tracking-[.24em] text-[#111827]/40">PERSONAL PORTFOLIO</span><span className="rounded-full border border-blue-600/15 bg-blue-50 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.14em] text-[#1D63ED]">Building what's next</span></div>
                  <div className="relative flex aspect-[1.03/1] items-center justify-center overflow-hidden rounded-[26px] border border-white bg-[radial-gradient(ellipse_at_50%_42%,#E0F2FE_0%,#E8F1FF_48%,#F8FAFC_78%)]"><div className="orbit-ring absolute h-[82%] aspect-square rounded-full border border-blue-700/15"/><div className="orbit-ring orbit-ring-two absolute h-[68%] aspect-square rotate-[-28deg] rounded-[40%] border border-blue-600/20"/><div className="absolute h-[53%] aspect-square rounded-full border border-white/90 shadow-[0_0_70px_rgba(29,99,237,.15),inset_0_0_35px_rgba(255,255,255,.9)]"/><div className="absolute h-[38%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,.95),rgba(96,165,250,.22)_45%,rgba(29,99,237,.08)_70%)] blur-[1px]"/><span className="relative select-none font-display text-[clamp(13rem,26vw,19rem)] font-semibold leading-none tracking-[-.16em] text-transparent bg-clip-text bg-[linear-gradient(145deg,#111827_8%,#1D63ED_58%,#7DD3FC_100%)] drop-shadow-[0_15px_24px_rgba(29,99,237,.16)]">S</span><span className="absolute bottom-4 right-4 rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[.2em] text-[#111827]/55 backdrop-blur-md">Samarth Tiwari</span></div>
                  <div className="flex flex-wrap items-end justify-between gap-4 px-1 pt-5"><div><p className="text-[9px] font-bold uppercase tracking-[.23em] text-[#1D63ED]">Currently building</p><p className="mt-1 font-display text-2xl font-semibold tracking-[-.05em]">STATIC APEX</p><p className="mt-1 text-xs text-[#111827]/55">A privacy-first personal AI system.</p></div><span className="rounded-full border border-[#111827]/10 bg-white/65 px-3 py-2 text-[8px] font-semibold uppercase tracking-[.16em] text-[#111827]/55">Project 001</span></div>
                </motion.div>
                <motion.div animate={{ y: [0,-8,0], rotate: [0,2,0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute -right-3 top-24 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/80 text-[#1D63ED] shadow-lg backdrop-blur-xl sm:flex"><Sparkles size={21}/></motion.div>
              </Reveal>
            </div>
          </section>

          <section id="focus" className="px-5 py-24 sm:px-8 sm:py-28"><div className="mx-auto max-w-[1160px]"><Reveal><SectionTitle eyebrow="What I focus on" title={<>Curiosity with a<br/><span className="font-serif font-normal italic text-[#1D63ED]">direction.</span></>} description="The areas I'm actively learning, exploring and applying through projects."/></Reveal><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{interests.map((item,i)=>{const Icon=item.icon;return <Reveal key={item.title} delay={i*.07}><motion.article whileHover={{ y: -8, scale: 1.015 }} transition={{ type:'spring', stiffness:240, damping:20 }} className="spotlight-card group relative h-full min-h-[225px] overflow-hidden rounded-[24px] border border-[#111827]/[.08] bg-white/80 p-6 shadow-[0_14px_45px_-34px_rgba(17,24,39,.2)]"><div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(29,99,237,.12),transparent_68%)] transition-transform duration-700 group-hover:scale-150"/><div className="relative flex h-11 w-11 items-center justify-center rounded-[14px] border border-blue-800/10 bg-[#EFF5FF] text-[#1D63ED] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon size={19} strokeWidth={1.7}/></div><h3 className="relative mt-7 font-display text-lg font-semibold tracking-[-.03em]">{item.title}</h3><p className="relative mt-3 text-sm leading-[1.75] text-[#111827]/60">{item.copy}</p><span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#1D63ED] transition-all duration-500 group-hover:w-full"/></motion.article></Reveal>})}</div></div></section>

          <section id="work" className="border-y border-[#111827]/[.06] bg-white/55 px-5 py-24 sm:px-8 sm:py-28"><div className="mx-auto max-w-[1160px]"><Reveal><div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><SectionTitle eyebrow="Selected work" title={<>Things I'm<br/><span className="font-serif font-normal italic text-[#1D63ED]">putting into motion.</span></>} description="A focused look at the projects I'm building. Status is labelled clearly — no inflated numbers or invented results."/><span className="hidden text-[10px] font-bold uppercase tracking-[.22em] text-[#111827]/40 md:block">PROJECTS / 01—02</span></div></Reveal><div className="mt-12 grid gap-5 lg:grid-cols-2">{projects.map((project,i)=>{const Icon=project.icon;return <Reveal key={project.number} delay={i*.1}><motion.article whileHover={{ y:-7 }} transition={{ type:'spring', stiffness:220, damping:20 }} className={\`spotlight-card group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#111827]/[.08] \${project.tone==='dark'?'bg-[#111827] text-white':'bg-white text-[#111827]'}\`}><div className={\`relative flex h-[245px] items-center justify-center overflow-hidden \${project.tone==='dark'?'bg-[radial-gradient(circle_at_50%_45%,rgba(96,165,250,.25),transparent_55%),linear-gradient(145deg,#1E3A8A,#111827)]':'bg-[linear-gradient(145deg,#DCEBFA,#EFF6FF)'}\`}><div className="project-orbit absolute h-[78%] aspect-square rounded-full border border-white/25"/><div className="absolute h-[58%] aspect-square rotate-[-28deg] rounded-[38%] border border-blue-300/35"/><div className="absolute h-[40%] aspect-square rounded-full border border-white/45 shadow-[0_0_55px_rgba(96,165,250,.16)]"/><Icon size={62} strokeWidth={1} className={\`relative \${project.tone==='dark'?'text-blue-100':'text-[#1D63ED]'} transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6\`}/><span className={\`absolute left-5 top-5 rounded-full border px-3 py-1.5 text-[8px] font-bold uppercase tracking-[.18em] \${project.tone==='dark'?'border-white/20 bg-white/10 text-white/65':'border-[#111827]/10 bg-white/60 text-[#111827]/55'}\`}>{project.label}</span></div><div className="flex flex-1 flex-col p-7 sm:p-8"><div className="flex items-start justify-between gap-4"><h3 className="font-display text-2xl font-semibold tracking-[-.045em] sm:text-3xl">{project.name}</h3><span className={\`font-serif text-xl italic \${project.tone==='dark'?'text-white/25':'text-[#111827]/25'}\`}>{project.number}</span></div><p className={\`mt-4 text-sm leading-[1.85] \${project.tone==='dark'?'text-white/60':'text-[#111827]/60'}\`}>{project.description}</p><div className="mt-6 flex flex-wrap gap-2">{project.tags.map(tag=><span key={tag} className={\`rounded-full border px-3 py-1.5 text-[9px] font-semibold tracking-wide \${project.tone==='dark'?'border-white/15 bg-white/[.06] text-white/65':'border-[#111827]/10 bg-[#F8FAFC] text-[#111827]/60'}\`}>{tag}</span>)}</div><a href={project.href} target={project.href.startsWith('http')?'_blank':undefined} rel={project.href.startsWith('http')?'noreferrer':undefined} className={\`mt-8 inline-flex w-fit items-center gap-2 border-b pb-2 text-xs font-bold transition-colors \${project.tone==='dark'?'border-blue-200/40 text-blue-100 hover:text-white':'border-blue-600/30 text-[#1D63ED] hover:text-[#174FC2]'}\`}>{project.action} <ArrowUpRight size={14}/></a></div></motion.article></Reveal>})}</div></div></section>

          <section id="about" className="px-5 py-24 sm:px-8 sm:py-28"><div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20"><Reveal><SectionTitle eyebrow="About me" title={<>Curious by nature.<br/><span className="font-serif font-normal italic text-[#1D63ED]">Driven to build.</span></>} /><p className="mt-7 max-w-[610px] text-base leading-[1.9] text-[#111827]/65">I'm interested in how technology changes the way people think, work and create. I enjoy exploring big ideas, understanding how things work and turning what I learn into something tangible.</p><p className="mt-5 max-w-[610px] text-base leading-[1.9] text-[#111827]/65">This portfolio documents that process: the projects I'm working on, the skills I'm developing and the lessons I pick up along the way. I'm early in the journey, and I want the work to speak for itself as it grows.</p><a href="#contact" className="group mt-8 inline-flex items-center gap-2 border-b border-[#1D63ED]/40 pb-2 text-xs font-bold text-[#111827] transition-colors hover:text-[#1D63ED]">Get in touch <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></a></Reveal><Reveal delay={.12}><div className="relative overflow-hidden rounded-[30px] border border-white bg-[linear-gradient(145deg,#DCEBFA,#E0F2FE_65%,#F8FAFC)] p-7 shadow-[0_35px_90px_-50px_rgba(17,24,39,.22)] sm:p-10"><div className="absolute inset-0 opacity-50 hero-grid"/><div className="relative flex aspect-[1.1/1] items-center justify-center overflow-hidden rounded-[22px] border border-white/80 bg-white/35"><div className="orbit-ring absolute h-[86%] aspect-square rounded-full border border-blue-700/15"/><div className="orbit-ring orbit-ring-two absolute h-[65%] aspect-square rotate-[-35deg] rounded-[40%] border border-blue-600/20"/><div className="absolute h-[42%] aspect-square rounded-full border border-white shadow-[0_0_55px_rgba(29,99,237,.18)]"/><span className="relative font-display text-[clamp(11rem,24vw,16rem)] font-semibold leading-none tracking-[-.16em] text-transparent bg-clip-text bg-[linear-gradient(145deg,#111827,#1D63ED_55%,#7DD3FC)]">S</span></div><div className="relative mt-6 flex items-end justify-between gap-4"><div><p className="text-[9px] font-bold uppercase tracking-[.22em] text-[#1D63ED]">My approach</p><p className="mt-1 font-display text-2xl font-semibold tracking-[-.04em]">Learn. Make. Refine.</p></div><span className="font-serif text-3xl italic text-[#1D63ED]/55">01</span></div></div></Reveal></div></section>

          <section className="bg-[#111827] px-5 py-24 text-white sm:px-8 sm:py-28"><div className="mx-auto max-w-[1160px]"><Reveal><SectionTitle dark eyebrow="How I approach building" title={<>From a question<br/><span className="font-serif font-normal italic text-blue-200">to something real.</span></>} description="A simple process that keeps projects grounded and moving forward."/><div className="mt-12 grid gap-4 md:grid-cols-3">{principles.map((item,i)=><motion.article key={item.title} whileHover={{ y:-6 }} className="spotlight-card rounded-[22px] border border-white/10 bg-white/[.04] p-7 transition-colors hover:border-blue-200/40 hover:bg-white/[.07]"><span className="font-serif text-2xl italic text-blue-200/60">0{i+1}</span><h3 className="mt-7 font-display text-xl font-semibold tracking-[-.03em]">{item.title}</h3><p className="mt-3 text-sm leading-[1.8] text-white/55">{item.copy}</p></motion.article>)}</div></Reveal></div></section>

          <section id="contact" className="px-5 py-24 sm:px-8 sm:py-28"><div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[32px] bg-[#1D63ED] px-6 py-16 text-center text-white shadow-[0_40px_100px_-48px_rgba(29,99,237,.5)] sm:px-12 sm:py-24"><div aria-hidden className="absolute inset-0 opacity-20 hero-grid"/><div aria-hidden className="absolute -right-20 -top-32 h-[430px] w-[430px] rounded-full bg-[radial-gradient(circle,rgba(224,242,254,.5),transparent_68%)] blur-3xl"/><div className="relative mx-auto max-w-3xl"><Reveal><Eyebrow dark>Contact</Eyebrow><h2 className="font-display text-[clamp(2.7rem,6vw,5.5rem)] font-semibold leading-[.98] tracking-[-.065em]">Have an idea?<br/><span className="font-serif font-normal italic text-blue-100">Let's talk.</span></h2><p className="mx-auto mt-6 max-w-lg text-sm leading-[1.85] text-white/75">For a conversation, collaboration or an interesting idea, send me a message.</p><a href="mailto:getsamarthtiwari@gmail.com" className="magnetic-cursor-target group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-xs font-bold text-[#111827] transition-all hover:-translate-y-1 hover:bg-blue-50" data-cursor-label="Write an email"><Mail size={15}/> Email me <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></a><a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="mx-auto mt-5 flex w-fit items-center gap-2 text-[11px] font-semibold text-white/75 transition-colors hover:text-white"><Youtube size={15}/> YouTube <ArrowUpRight size={12}/></a></Reveal></div></div></section>
        </main>

        <footer className="relative overflow-hidden bg-[#0B1220] px-5 pb-8 pt-12 text-white sm:px-8"><div aria-hidden className="absolute inset-0 opacity-15 hero-grid"/><div className="relative mx-auto max-w-[1160px]"><div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center"><div><a href="#home" className="inline-flex items-center gap-3"><BrandMark/><span className="font-display text-lg font-semibold">Samarth Tiwari<span className="text-blue-300">.</span></span></a><p className="mt-3 text-sm text-white/45">Exploring. Building. Improving.</p></div><div className="flex flex-wrap gap-x-7 gap-y-3">{NAV.map(item=><a key={item.href} href={item.href} className="text-xs text-white/55 transition-colors hover:text-white">{item.label}</a>)}<a href="mailto:getsamarthtiwari@gmail.com" className="text-xs text-white/55 transition-colors hover:text-white">Email</a></div></div><div className="flex flex-col justify-between gap-3 pt-6 text-[10px] font-medium uppercase tracking-[.18em] text-white/35 sm:flex-row"><span>© {new Date().getFullYear()} Samarth Tiwari</span><a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-white">Back to top <ArrowUpRight size={12}/></a><span>Designed to keep evolving.</span></div></div></footer>
      </div>
    </MotionConfig>
  );
}
