import { useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, BrainCircuit, Compass, Lightbulb, Mail, Menu, X, Youtube, Sparkles, BookOpen, Globe2 } from 'lucide-react';
import { CONTACT, FOCUS_AREAS } from '@/lib/data';

const nav = [{label:'About',href:'#about'},{label:"What I'm up to",href:'#currently'},{label:'Interests',href:'#interests'}];

function Reveal({children,delay=0,className=''}:{children:ReactNode;delay?:number;className?:string}) {
  return <motion.div className={className} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.65,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}

function Header(){
 const [open,setOpen]=useState(false);
 return <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
  <nav className="mx-auto flex h-[4.4rem] max-w-6xl items-center justify-between rounded-full border border-white/90 bg-white/80 px-5 shadow-[0_14px_45px_-28px_rgba(35,91,145,.4)] backdrop-blur-2xl sm:px-7">
   <a href="#home" className="font-display text-[15px] font-semibold tracking-tight text-[#153b62]">Samarth Tiwari<span className="text-[#438fe2]">.</span></a>
   <div className="hidden items-center gap-8 md:flex">{nav.map(n=><a key={n.href} href={n.href} className="text-[13px] font-medium text-[#42617e] transition hover:text-[#176dc4]">{n.label}</a>)}<a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[#176fc4] px-5 py-2.5 text-xs font-semibold text-white">Say hello <ArrowUpRight size={14}/></a></div>
   <button onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9e9f8] text-[#153b62] md:hidden">{open?<X size={19}/>:<Menu size={19}/>}</button>
  </nav>
  {open&&<div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden">{nav.map(n=><a key={n.href} href={n.href} onClick={()=>setOpen(false)} className="block border-b border-[#e5f0fa] py-4 text-base font-medium text-[#244b70]">{n.label}</a>)}<a href="#contact" onClick={()=>setOpen(false)} className="mt-4 block rounded-full bg-[#176fc4] px-5 py-3 text-center text-sm font-semibold text-white">Say hello</a></div>}
 </header>;
}

function Hero(){
 return <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-6 pb-16 pt-32 sm:px-10 lg:px-12">
  <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_12%,rgba(174,216,255,.75),transparent_48%),radial-gradient(ellipse_at_88%_74%,rgba(202,231,255,.9),transparent_48%),linear-gradient(135deg,#f9fcff,#eaf5ff_52%,#f8fcff)]"/>
  <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
   <div className="relative z-10">
    <Reveal><div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white bg-white/75 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#3976aa] shadow-sm"><span className="h-2 w-2 rounded-full bg-[#4d9be6]"/> Personal website · India</div></Reveal>
    <Reveal delay={.06}><h1 className="font-display text-[clamp(3.5rem,8vw,6.7rem)] font-semibold leading-[.94] tracking-[-.075em] text-[#153b62]">Hey, I'm Samarth<span className="text-[#438fe2]">.</span><br/><span className="font-serif font-normal italic tracking-[-.055em] text-[#438fe2]">Curious by nature.</span></h1></Reveal>
    <Reveal delay={.12}><p className="mt-7 max-w-xl text-[clamp(1rem,1.5vw,1.17rem)] leading-[1.85] text-[#496985]">I’m interested in artificial intelligence, technology and the ideas shaping how we learn, create and solve problems. I enjoy exploring how things work and sharing what I discover along the way.</p></Reveal>
    <Reveal delay={.18}><div className="mt-9 flex flex-wrap gap-3"><a href="#currently" className="inline-flex items-center gap-2 rounded-full bg-[#176fc4] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-14px_rgba(23,111,196,.65)] transition hover:-translate-y-0.5">Find me online <ArrowUpRight size={16}/></a><a href="#about" className="inline-flex items-center gap-2 rounded-full border border-[#b9d8f2] bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#28577f] hover:bg-white">More about me <ArrowDownRight size={15}/></a></div></Reveal>
    <Reveal delay={.24}><div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#9fc8eb]/45 pt-6 text-[10px] font-semibold uppercase tracking-[.2em] text-[#6486a3]"><span>Artificial intelligence</span><span>Technology</span><span>Creative thinking</span></div></Reveal>
   </div>
   <Reveal delay={.14} className="relative mx-auto w-full max-w-[480px]">
    <div className="relative aspect-[.94/1] overflow-hidden rounded-[2.4rem] border border-white/90 bg-[radial-gradient(circle_at_50%_35%,#fff,rgba(219,239,255,.95)_55%,rgba(183,220,251,.82))] p-5 shadow-[0_35px_90px_-45px_rgba(43,104,157,.4)] sm:p-7">
     <div aria-hidden className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(75,145,205,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(75,145,205,.13)_1px,transparent_1px)] [background-size:34px_34px]"/>
     <div className="relative flex items-center justify-between"><span className="text-[9px] font-bold uppercase tracking-[.25em] text-[#6090b8]">A little introduction</span><Sparkles size={16} className="text-[#438fe2]"/></div>
     <div className="relative flex h-[78%] items-center justify-center">
      <div aria-hidden className="absolute h-[82%] aspect-square rounded-full border border-[#70aee0]/35"/>
      <div aria-hidden className="absolute h-[65%] aspect-square rotate-[-22deg] rounded-[42%] border border-[#70aee0]/35"/>
      <div aria-hidden className="absolute h-[50%] aspect-square rounded-full border border-white shadow-[0_0_65px_rgba(72,151,218,.2)]"/>
      <span className="font-display text-[clamp(13rem,26vw,18rem)] font-semibold leading-none tracking-[-.15em] text-transparent [-webkit-text-stroke:2px_rgba(40,112,174,.58)]">S</span>
      <span className="absolute bottom-[8%] right-[7%] rounded-full border border-white bg-white/75 px-4 py-2 text-[9px] font-bold uppercase tracking-[.2em] text-[#3976aa] shadow-sm">Learn · Explore · Create</span>
     </div>
     <div className="relative flex items-center justify-between border-t border-[#9fc8eb]/45 pt-4"><span className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#6b91b2]">Samarth Tiwari</span><span className="text-[9px] text-[#7b9bb7]">Personal profile / 01</span></div>
    </div>
   </Reveal>
  </div>
 </section>;
}

function Currently(){
 const items=[
  {name:'YouTube',detail:'Videos and things I share.',meta:'Watch and follow along',href:'https://www.youtube.com/@itssamarthtiwari',Icon:Youtube},
  {name:'Artificial intelligence',detail:'A topic I enjoy learning about.',meta:'Explore ideas and tools',href:'#interests',Icon:BrainCircuit},
  {name:'Technology',detail:'Discovering how digital things work.',meta:'Curiosity in practice',href:'#interests',Icon:Globe2},
  {name:'Learning',detail:'Collecting ideas and new perspectives.',meta:'Always something new',href:'#about',Icon:BookOpen}
 ];
 return <section id="currently" className="relative overflow-hidden px-6 py-24 sm:px-10 sm:py-28 lg:px-12"><div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#eaf5ff,#f7fbff_50%,#e5f2ff)]"/><div className="mx-auto max-w-6xl">
  <Reveal><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">Around the web</p><h2 className="font-display text-4xl font-semibold tracking-[-.06em] text-[#173e64] sm:text-5xl">What I'm up to<span className="text-[#438fe2]">.</span></h2></div><p className="max-w-sm text-sm leading-7 text-[#64819a]">A few places and subjects that are part of my world right now.</p></div></Reveal>
  <div className="mt-10 grid gap-4 sm:grid-cols-2">{items.map((item,i)=><Reveal key={item.name} delay={i*.05}><a href={item.href} target={item.href.startsWith('http')?'_blank':undefined} rel="noreferrer" className="group flex h-full min-h-[145px] items-center gap-5 rounded-[1.7rem] border border-white/90 bg-white/75 p-6 shadow-[0_18px_50px_-38px_rgba(43,104,157,.35)] transition hover:-translate-y-1 hover:bg-white sm:p-7"><span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e5f2ff] text-[#287ec4]"><item.Icon size={25}/></span><span className="min-w-0 flex-1"><span className="block text-[9px] font-bold uppercase tracking-[.22em] text-[#7b9bb7]">{item.meta}</span><span className="mt-1 block font-display text-xl font-semibold text-[#214d73]">{item.name}</span><span className="mt-1 block text-xs leading-5 text-[#6d8ba5]">{item.detail}</span></span><ArrowUpRight size={18} className="shrink-0 text-[#77a9d2] transition group-hover:-translate-y-1 group-hover:translate-x-1"/></a></Reveal>)}</div>
 </div></section>;
}

function Featured(){
 return <section className="px-6 py-20 sm:px-10 lg:px-12"><div className="mx-auto max-w-6xl"><Reveal><div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">The things that inspire me</p><h2 className="font-display text-3xl font-semibold tracking-[-.055em] text-[#173e64] sm:text-4xl">A world of ideas<span className="text-[#438fe2]">.</span></h2></div><span className="text-xs text-[#7b9bb7]">Curiosity has no category.</span></div></Reveal>
  <div className="grid gap-4 md:grid-cols-3"><Reveal><div className="flex h-full min-h-[190px] flex-col justify-between rounded-[1.7rem] border border-[#dcecf9] bg-white/75 p-7"><BrainCircuit size={26} className="text-[#438fe2]"/><div><h3 className="font-display text-xl font-semibold text-[#214d73]">Artificial intelligence</h3><p className="mt-2 text-sm leading-6 text-[#6a879f]">How intelligent systems can help people think, learn and create.</p></div></div></Reveal><Reveal delay={.06}><div className="flex h-full min-h-[190px] flex-col justify-between rounded-[1.7rem] border border-[#dcecf9] bg-[linear-gradient(145deg,#edf7ff,#fff)] p-7"><Compass size={26} className="text-[#438fe2]"/><div><h3 className="font-display text-xl font-semibold text-[#214d73]">New perspectives</h3><p className="mt-2 text-sm leading-6 text-[#6a879f]">Learning from people, ideas and different ways of seeing the world.</p></div></div></Reveal><Reveal delay={.12}><div className="flex h-full min-h-[190px] flex-col justify-between rounded-[1.7rem] border border-[#dcecf9] bg-white/75 p-7"><Lightbulb size={26} className="text-[#438fe2]"/><div><h3 className="font-display text-xl font-semibold text-[#214d73]">Creative thinking</h3><p className="mt-2 text-sm leading-6 text-[#6a879f]">Connecting ideas and finding thoughtful approaches to problems.</p></div></div></Reveal></div>
 </div></section>;
}

function Recognition(){
 return <section className="px-6 py-20 sm:px-10 lg:px-12"><div className="mx-auto max-w-6xl rounded-[2.2rem] border border-white/90 bg-[linear-gradient(135deg,#eaf5ff,#f9fcff_55%,#e4f2ff)] p-8 shadow-[0_25px_70px_-48px_rgba(43,104,157,.32)] sm:p-12"><Reveal><div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:items-center"><div><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">A personal note</p><h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-.06em] text-[#173e64] sm:text-4xl">Learning is a journey, not a finish line.</h2></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-white bg-white/75 p-5"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-[#7b9bb7]">Keep asking</span><p className="mt-2 font-display text-lg font-semibold text-[#214d73]">Better questions</p><p className="mt-1 text-xs leading-5 text-[#6d8ba5]">Curiosity makes room for discovery.</p></div><div className="rounded-2xl border border-white bg-white/75 p-5"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-[#7b9bb7]">Keep exploring</span><p className="mt-2 font-display text-lg font-semibold text-[#214d73]">Fresh perspectives</p><p className="mt-1 text-xs leading-5 text-[#6d8ba5]">There is always more to understand.</p></div></div></div></Reveal></div></section>;
}

function About(){
 return <section id="about" className="px-6 py-24 sm:px-10 sm:py-32 lg:px-12"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_.9fr] lg:gap-20">
  <Reveal><p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">A little introduction</p><h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-.06em] text-[#173e64] sm:text-5xl">Interested in how the world <span className="font-serif font-normal italic text-[#438fe2]">works.</span></h2><div className="mt-7 max-w-xl space-y-5 text-[15px] leading-[1.9] text-[#56738d]"><p>I'm Samarth Tiwari. I'm curious about the intersection of artificial intelligence, technology, creativity and entrepreneurship.</p><p>I enjoy learning new concepts, exploring tools and understanding how thoughtful ideas can make everyday experiences better.</p><p>This website is a simple introduction to who I am and the things I find interesting.</p></div></Reveal>
  <Reveal delay={.12} className="self-center"><div className="relative overflow-hidden rounded-[2rem] border border-white bg-[linear-gradient(145deg,#fff, #e2f1ff)] p-8 shadow-[0_25px_70px_-45px_rgba(43,104,157,.32)] sm:p-10"><div aria-hidden className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(75,145,205,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(75,145,205,.12)_1px,transparent_1px)] [background-size:32px_32px]"/><div className="relative"><p className="text-[9px] font-bold uppercase tracking-[.26em] text-[#6b9bc2]">A simple philosophy</p><p className="mt-7 font-display text-3xl font-semibold leading-tight tracking-[-.045em] text-[#1c4a73] sm:text-4xl">Stay curious.<br/><span className="font-serif font-normal italic text-[#438fe2]">Keep discovering.</span></p><p className="mt-6 text-sm leading-[1.85] text-[#63809a]">Ask questions, stay open to learning and appreciate the process of figuring things out.</p><div className="mt-9 border-t border-[#b8d7ef]/60 pt-5 text-[9px] font-semibold uppercase tracking-[.22em] text-[#7c9bb6]">Curiosity · Learning · Perspective</div></div></div></Reveal>
 </div></section>;
}

function Interests(){
 return <section id="interests" className="px-6 py-24 sm:px-10 sm:py-28 lg:px-12"><div className="mx-auto max-w-6xl"><Reveal><p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">Areas of interest</p><div className="flex flex-wrap items-end justify-between gap-5"><h2 className="max-w-2xl font-display text-4xl font-semibold tracking-[-.06em] text-[#173e64] sm:text-5xl">Things I enjoy exploring<span className="text-[#438fe2]">.</span></h2><p className="max-w-sm text-sm leading-7 text-[#64819a]">A snapshot of the subjects that keep me curious.</p></div></Reveal>
  <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{FOCUS_AREAS.map((area,i)=><Reveal key={area.title} delay={i*.04}><article className="h-full rounded-[1.6rem] border border-[#dcecf9] bg-white/80 p-6 transition hover:-translate-y-1 hover:border-[#b8d9f4] hover:shadow-lg sm:p-7"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5ff] text-[#438fe2]"><Sparkles size={20}/></span><span className="font-mono text-[10px] tracking-widest text-[#9bb6cd]">{area.glyph}</span></div><h3 className="mt-6 font-display text-xl font-semibold text-[#214d73]">{area.title}</h3><p className="mt-2 text-sm leading-7 text-[#6a879f]">{area.description}</p></article></Reveal>)}</div>
 </div></section>;
}

function Story(){
 return <section className="px-6 pb-24 pt-8 sm:px-10 lg:px-12"><div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-[1.2fr_.8fr]"><Reveal><div className="flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white bg-[radial-gradient(circle_at_80%_20%,rgba(163,210,250,.8),transparent_42%),linear-gradient(135deg,#eaf5ff,#f9fcff)] p-8 sm:p-10"><span className="text-[9px] font-bold uppercase tracking-[.28em] text-[#6090b8]">A thought to keep</span><p className="max-w-xl font-display text-3xl font-semibold leading-tight tracking-[-.05em] text-[#214d73] sm:text-4xl">The most interesting things begin with a question.</p><span className="font-serif text-lg italic text-[#438fe2]">Stay curious. — Samarth</span></div></Reveal><Reveal delay={.08}><div className="flex h-full min-h-[280px] flex-col justify-between rounded-[2rem] border border-[#dcecf9] bg-white/80 p-8 sm:p-10"><BookOpen size={27} className="text-[#438fe2]"/><div><p className="text-[9px] font-bold uppercase tracking-[.25em] text-[#7b9bb7]">A note on learning</p><h3 className="mt-3 font-display text-2xl font-semibold text-[#214d73]">Always a student.</h3><p className="mt-3 text-sm leading-7 text-[#6a879f]">Exploring ideas, finding new perspectives and enjoying the process of learning something unfamiliar.</p></div></div></Reveal></div></section>;
}

function Contact(){
 return <section id="contact" className="px-6 pb-12 pt-8 sm:px-10 lg:px-12"><div className="mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] border border-white/90 bg-[radial-gradient(ellipse_at_85%_15%,rgba(167,213,250,.8),transparent_45%),linear-gradient(135deg,#e7f4ff,#f8fcff_60%,#eaf5ff)] p-8 shadow-[0_25px_70px_-45px_rgba(43,104,157,.35)] sm:p-12 lg:p-16"><Reveal><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#438fe2]">Get in touch</p><div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><h2 className="font-display text-4xl font-semibold tracking-[-.06em] text-[#173e64] sm:text-6xl">Let's connect<span className="text-[#438fe2]">.</span></h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#64819a]">Have something interesting to share or discuss? I'd be happy to hear from you.</p></div><div className="flex flex-wrap gap-3"><a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 rounded-full bg-[#176fc4] px-6 py-3.5 text-sm font-semibold text-white"><Mail size={16}/> Email me</a><a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#b9d8f2] bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#28577f]"><Youtube size={16}/> YouTube</a></div></div></Reveal></div><footer className="mx-auto flex max-w-6xl flex-col gap-3 px-1 pt-8 text-xs text-[#7894ad] sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Samarth Tiwari</span><span>Curious by nature. Always learning.</span></footer></section>;
}

export default function App(){
 return <MotionConfig reducedMotion="user"><div className="min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f8fcff_0%,#eaf5ff_48%,#f6fbff_100%)] font-body text-[#173e64]"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a><Header/><main id="main-content"><Hero/><Currently/><Featured/><Recognition/><About/><Interests/><Story/><Contact/></main></div></MotionConfig>;
}
