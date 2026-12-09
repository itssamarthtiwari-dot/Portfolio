import { useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight, ArrowUpRight, BrainCircuit, Code2, Layers3, Mail, Menu, X, Youtube,
} from 'lucide-react';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

const links = [
  { label: 'STATIC APEX', href: '#static-apex' },
  { label: 'Focus', href: '#focus' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const focus = [
  { number: '01', icon: BrainCircuit, title: 'AI & intelligent systems', copy: 'Exploring practical applications of AI, with an emphasis on usefulness, privacy and thoughtful design.' },
  { number: '02', icon: Code2, title: 'Software development', copy: 'Developing the technical skills to turn ideas into reliable, well-crafted digital experiences.' },
  { number: '03', icon: Layers3, title: 'Product design & thinking', copy: 'Shaping ideas around clear problems, considered decisions and useful outcomes.' },
];



function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30, scale: 0.985, filter: 'blur(7px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px', amount: 0.16 }}
      transition={{ duration: 0.82, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ label, title, description }: { label: string; title: React.ReactNode; description?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow"><span />{label}</p>
      <h2 className="section-heading">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Mark({ large = false }: { large?: boolean }) {
  return (
    <span className={large ? 'brand-mark brand-mark-large' : 'brand-mark'} aria-hidden="true">
      <svg viewBox="0 0 100 100" role="presentation" focusable="false">
        <path className="mark-frame" d="M24 10H76Q90 10 90 24V76Q90 90 76 90H24Q10 90 10 76V24Q10 10 24 10Z" />
        <path className="mark-stroke" d="M68 30C62 22 51 19 41 23C30 27 26 37 32 45C37 52 49 52 59 56C71 61 73 73 64 81C55 89 39 87 29 78" />
        <path className="mark-accent" d="M70 19H82V31" />
      </svg>
    </span>
  );
}

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <span className={footer ? 'brand-lockup brand-lockup-footer' : 'brand-lockup'}>
      <Mark />
      <span className="brand-copy">
        <strong>Samarth Tiwari</strong>
        <small>Ideas into something real.</small>
      </span>
    </span>
  );
}


const inspirationSlides = [
  {
    number: '01', category: 'ARTIFICIAL INTELLIGENCE', name: 'INTELLIGENCE, BUILT FROM IDEAS',
    line: 'A new kind of capability begins with curiosity.',
    connection: 'AI is the starting point of the STATIC APEX vision: technology that can understand, organise and help turn complex questions into useful outcomes.',
    visual: 'intelligence', credit: 'AI INFRASTRUCTURE · VISUAL REFERENCE',
  },
  {
    number: '02', category: 'LARGE LANGUAGE MODELS', name: 'THE POWER OF LANGUAGE',
    line: 'Patterns become understanding. Context gives it direction.',
    connection: 'Large language models show how far machine reasoning and communication have come. STATIC APEX takes inspiration from that progress while keeping the experience purposeful and considered.',
    visual: 'llms', credit: 'LLM ARCHITECTURE · VISUAL REFERENCE',
  },
  {
    number: '03', category: 'TONY STARK', name: 'THINK LIKE A BUILDER',
    line: 'Imagine it. Engineer it. Improve it.',
    connection: 'Tony Stark represents the maker mindset: curiosity, experimentation, ambitious ideas and the determination to turn concepts into working technology. That spirit is a major inspiration behind STATIC APEX.',
    visual: 'stark', credit: 'TONY STARK · MARVEL STUDIOS',
  },
  {
    number: '04', category: 'J.A.R.V.I.S.', name: 'A MORE NATURAL WAY TO INTERACT',
    line: 'Technology should feel like a capable partner.',
    connection: 'J.A.R.V.I.S. is the fictional reference point: an intelligent assistant that feels present, useful and seamlessly integrated. STATIC APEX is our own independent interpretation of that ambition.',
    visual: 'jarvis', credit: 'J.A.R.V.I.S. · FILM INSPIRATION',
  },
  {
    number: '05', category: 'THE BUILDER’S MINDSET', name: 'THINK BEYOND THE OBVIOUS',
    line: 'Stay curious. Build carefully. Keep raising the standard.',
    connection: 'The mindset behind this project is to question what exists, research before deciding, turn ambitious ideas into practical steps, and keep refining until the result feels right.',
    visual: 'mindset', credit: 'THE MAKER MINDSET · CONCEPTUAL IMAGE',
  },
];

function ApexFallback({ type }: { type: string }) {
  const common = (
    <>
      <defs>
        <linearGradient id="apex-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102D4B" />
          <stop offset="55%" stopColor="#071B30" />
          <stop offset="100%" stopColor="#030B16" />
        </linearGradient>
        <linearGradient id="apex-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8AE8E2" />
          <stop offset="100%" stopColor="#3985D7" />
        </linearGradient>
        <pattern id="apex-grid" width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M42 0H0V42" fill="none" stroke="#A8D8F0" strokeOpacity=".12" strokeWidth="1" />
        </pattern>
        <filter id="apex-blur"><feGaussianBlur stdDeviation="12" /></filter>
      </defs>
      <rect width="1200" height="760" fill="url(#apex-bg)" />
      <rect width="1200" height="760" fill="url(#apex-grid)" />
      <circle cx="600" cy="350" r="235" fill="#40B9D2" opacity=".12" filter="url(#apex-blur)" />
    </>
  );
  return (
    <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Original STATIC APEX themed visual artwork">
      {common}
      {type === 'intelligence' && (
        <>
          <g fill="none" stroke="#75DAD8" strokeOpacity=".75" strokeWidth="2">
            {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${160 + i * 125} 180 Q600 30 ${1040 - i * 55} 570`} opacity=".3" />)}
            <path d="M180 420 360 260 510 420 690 210 850 410 1030 250" />
            <path d="M180 420 370 550 510 420 690 560 850 410 1030 540" opacity=".55" />
          </g>
          {[[180,420],[360,260],[510,420],[690,210],[850,410],[1030,250],[370,550],[690,560],[1030,540]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="22" fill="#65D8D5" opacity=".12"/><circle cx={x} cy={y} r="7" fill="#A6F5ED"/><circle cx={x} cy={y} r="3" fill="#fff"/></g>)}
          <text x="600" y="680" textAnchor="middle" fill="#EAFBFF" fontSize="22" letterSpacing="9">NEURAL SYSTEMS / INTELLIGENCE</text>
        </>
      )}
      {type === 'llms' && (
        <>
          <g stroke="#6DD9D4" strokeWidth="2" fill="none" opacity=".75">
            {[0,1,2,3,4].map((i)=><g key={i}><path d={`M250 ${190+i*82} L460 ${230+i*64} L700 ${190+i*82} L950 ${230+i*64}`}/></g>)}
            <rect x="420" y="250" width="360" height="260" rx="28" stroke="#9CEFE9" strokeWidth="3" fill="#0D3450" fillOpacity=".8"/>
            <path d="M480 320H720M480 380H720M480 440H720" opacity=".65"/>
          </g>
          {Array.from({length:5},(_,i)=><g key={i}><circle cx="250" cy={190+i*82} r="13" fill="#A3F4E9"/><circle cx="950" cy={230+i*64} r="13" fill="#A3F4E9"/></g>)}
          <text x="600" y="350" textAnchor="middle" fill="#E9FFFF" fontSize="54" fontWeight="700" letterSpacing="7">LLM</text>
          <text x="600" y="405" textAnchor="middle" fill="#8BDDDC" fontSize="19" letterSpacing="5">TOKENS · CONTEXT · REASONING</text>
          <text x="600" y="680" textAnchor="middle" fill="#EAFBFF" fontSize="22" letterSpacing="9">LANGUAGE MODEL ARCHITECTURE</text>
        </>
      )}
      {type === 'stark' && (
        <>
          <path d="M0 590 300 390 500 540 760 260 1200 550V760H0Z" fill="#0B2740" stroke="#387FA0" strokeWidth="2"/>
          <path d="M0 620H1200M120 0V760M1080 0V760" stroke="#5BB9C9" strokeOpacity=".3" strokeWidth="2"/>
          <circle cx="600" cy="350" r="150" fill="none" stroke="#73E2DB" strokeWidth="3" opacity=".75"/>
          <circle cx="600" cy="350" r="112" fill="#1B7890" fillOpacity=".22" stroke="#8CEDE5" strokeWidth="2"/>
          <path d="M600 260 690 430H510Z" fill="url(#apex-glow)" opacity=".9"/>
          <path d="M565 385H635" stroke="#071B30" strokeWidth="12" strokeLinecap="round"/>
          <g fill="#D7F8F5"><circle cx="170" cy="210" r="5"/><circle cx="1030" cy="170" r="5"/><circle cx="930" cy="520" r="5"/></g>
          <text x="600" y="610" textAnchor="middle" fill="#F0FFFF" fontSize="38" letterSpacing="8">THE BUILDER'S MINDSET</text>
          <text x="600" y="660" textAnchor="middle" fill="#8BDDDC" fontSize="18" letterSpacing="5">IMAGINE / ENGINEER / ITERATE</text>
        </>
      )}
      {type === 'jarvis' && (
        <>
          <g fill="none" stroke="#77E1DE" strokeWidth="2">
            {[0,1,2,3].map((i)=><ellipse key={i} cx="600" cy="340" rx={150+i*75} ry={90+i*45} opacity={.75-i*.12} transform={`rotate(${i*18} 600 340)`}/>)}
          </g>
          <circle cx="600" cy="340" r="78" fill="#4CC6CE" fillOpacity=".14" stroke="#A1F3EC" strokeWidth="3"/>
          <path d="M600 282 652 386H548Z" fill="url(#apex-glow)"/>
          <path d="M574 370H626" stroke="#09213A" strokeWidth="9" strokeLinecap="round"/>
          <g fill="#A5F3EE"><circle cx="340" cy="340" r="8"/><circle cx="860" cy="340" r="8"/><circle cx="600" cy="150" r="7"/><circle cx="600" cy="530" r="7"/></g>
          <path d="M340 340H522M678 340H860M600 150V262M600 418V530" stroke="#7BDDDC" strokeDasharray="5 10" strokeWidth="2"/>
          <text x="600" y="650" textAnchor="middle" fill="#F0FFFF" fontSize="38" letterSpacing="10">A MORE NATURAL INTERFACE</text>
        </>
      )}
      {type === 'mindset' && (
        <>
          <path d="M150 560 380 330 520 450 760 180 1040 500" fill="none" stroke="#78E1DA" strokeWidth="4"/>
          <g fill="#A6F4EC">{[[150,560],[380,330],[520,450],[760,180],[1040,500]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="20" opacity=".2"/><circle cx={x} cy={y} r="7"/></g>)}</g>
          <circle cx="600" cy="355" r="220" fill="none" stroke="#5ABFCB" strokeOpacity=".4" strokeWidth="2" strokeDasharray="3 13"/>
          <path d="M600 255 700 445H500Z" fill="url(#apex-glow)" opacity=".85"/>
          <path d="M560 400H640" stroke="#08213A" strokeWidth="12" strokeLinecap="round"/>
          <text x="600" y="650" textAnchor="middle" fill="#F0FFFF" fontSize="38" letterSpacing="9">THINK BEYOND THE OBVIOUS</text>
        </>
      )}
    </svg>
  );
}

function ApexVisual({ type }: { type: string }) {
  const visuals: Record<string, { src: string; alt: string }> = {
    intelligence: { src: 'https://redmondmag.com/-/media/ECG/redmondmag/Images/IntroImages2024/AIsupercomputerdata1.jpg', alt: 'AI computing environment and neural network' },
    llms: { src: 'https://miro.medium.com/v2/resize%3Afit%3A1400/1%2AefC4dJ-xKWO6XJS3cvNGcg.png', alt: 'Large language model architecture' },
    stark: { src: 'https://cdn.marvel.com/content/2x/002irm_ons_inl_14.jpg', alt: 'Tony Stark working on technology' },
    jarvis: { src: 'https://www.focus.it/site_stored/imgs/0004/047/jarvis.1020x680.jpg', alt: 'JARVIS-inspired holographic interface' },
    mindset: { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=85', alt: 'Technology workspace' },
  };
  const visual = visuals[type] ?? visuals.intelligence;
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#071B30]">
      <ApexFallback type={type} />
      <img
        src={visual.src}
        alt={visual.alt}
        className="absolute inset-0 h-full w-full object-cover"
        loading={type === 'intelligence' ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={(event) => { event.currentTarget.style.display = 'none'; }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06172B]/75 via-[#06172B]/5 to-[#06172B]/10" />
      <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2 sm:bottom-6 sm:left-6">
        <span className="flex items-center gap-2 rounded-full border border-white/35 bg-[#071B30]/70 px-3 py-2 text-[9px] font-semibold tracking-[.16em] text-white backdrop-blur-md">
          <Mark /> ST / PERSONAL MARK
        </span>
        <span className="flex items-center gap-2 rounded-full border border-white/35 bg-[#071B30]/70 px-3 py-2 text-[9px] font-semibold tracking-[.16em] text-white backdrop-blur-md">
          <svg viewBox="0 0 32 32" className="h-4 w-4" aria-hidden="true">
            <path d="M16 3 30 29H23L16 15 9 29H2Z" fill="#70D5D3" />
            <path d="M11 21H21" stroke="#071B30" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          STATIC APEX
        </span>
      </div>
    </div>
  );
}

function HorizontalInspirationGallery() {
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: galleryRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-80%']);

  return (
    <div ref={galleryRef} className="relative left-1/2 w-screen -translate-x-1/2 h-[500vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <motion.div style={{ x }} className="flex h-full w-[500vw] will-change-transform">
          {inspirationSlides.map((slide, index) => (
            <article key={slide.number} className="relative flex h-full w-screen min-w-[100vw] items-center justify-center overflow-hidden px-5 py-20 sm:px-10 lg:px-16">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(90,151,205,.13),transparent_48%)]" />
              <div className="relative grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
                <div className="relative order-2 overflow-hidden rounded-[1.4rem] bg-[#DCE7F2] shadow-[0_28px_90px_-42px_rgba(20,55,95,.42)] lg:order-1">
                  <div className="relative aspect-[1.16/1] h-[36svh] max-h-[36svh] w-full overflow-hidden rounded-[1.4rem] bg-[#EAF2F9] shadow-[0_28px_90px_-42px_rgba(20,55,95,.42)] sm:aspect-[1.35/1] sm:h-[58svh] sm:max-h-[58svh]">
                    <ApexVisual type={slide.visual} />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06172B]/20 via-transparent to-white/5" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/85 px-3 py-2 text-[9px] font-semibold tracking-[.2em] text-[#183452] backdrop-blur sm:left-6 sm:top-6">{slide.number} / 05</span>
                    <span className="absolute bottom-4 right-4 text-[9px] font-medium tracking-[.18em] text-white/90 sm:bottom-6 sm:right-6">STATIC APEX / {slide.credit}</span>
                  </div>
                </div>
                <div className="order-1 flex flex-col justify-center lg:order-2">
                  <p className="mb-5 flex items-center gap-2 text-[9px] font-semibold tracking-[.24em] text-[#4774A5] sm:text-[10px]"><span className="h-1.5 w-1.5 rounded-full bg-[#36AFC0]" />{slide.category}</p>
                  <p className="mb-4 text-[10px] font-semibold tracking-[.22em] text-[#7C91A8]">AN IDEA THAT SHAPES THE VISION</p>
                  <h3 className="max-w-2xl font-display text-[clamp(2.5rem,6.5vw,6.2rem)] font-semibold leading-[.94] tracking-[-.075em] text-[#0B1C33]">{slide.name}</h3>
                  <p className="mt-6 max-w-xl text-xl font-medium leading-snug tracking-[-.035em] text-[#397FC2] sm:mt-8 sm:text-3xl">{slide.line}</p>
                  <div className="mt-7 max-w-xl border-l-2 border-[#58BFC6] pl-4 sm:mt-8">
                    <p className="mb-2 text-[9px] font-bold tracking-[.2em] text-[#4774A5]">THE STATIC APEX CONNECTION</p>
                    <p className="text-sm leading-7 text-[#526579] sm:text-base">{slide.connection}</p>
                  </div>
                  <p className="mt-7 w-fit text-[10px] font-semibold tracking-[.16em] text-slate-500">{slide.credit}</p>
                  <div className="mt-10 flex items-center gap-3 text-[9px] font-semibold tracking-[.2em] text-[#7890A8] sm:mt-14">
                    <span className="h-px w-10 bg-[#9DB8D1]" />
                    SCROLL TO CONTINUE
                  </div>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
        <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-center justify-between text-[9px] font-semibold tracking-[.2em] text-[#7189A2] sm:bottom-7 sm:left-10 sm:right-10">
          <span>AI · IDEAS · INSPIRATION</span>
          <span>01 — 05</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell min-h-screen overflow-x-clip bg-white text-slate-950">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Cursor />
        <ScrollProgress />

        <header className="site-header">
          <div className="nav-wrap">
            <a href="#home" className="brand" aria-label="Samarth Tiwari — Ideas into something real">
              <BrandLockup />
            </a>

            <nav className="desktop-nav" aria-label="Main navigation">
              {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            </nav>

            <a href="#contact" className="nav-cta">
              Let's connect <ArrowUpRight size={15} />
            </a>

            <button
              className="mobile-toggle"
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {menuOpen && (
            <motion.nav
              className="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              aria-label="Mobile navigation"
            >
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={16} /></a>
              ))}
              <a href="#contact" onClick={() => setMenuOpen(false)}>Let's connect<ArrowUpRight size={16} /></a>
            </motion.nav>
          )}
        </header>

        <main id="main-content">
          <section id="home" className="hero-section">
            <div className="hero-inner hero-inner-centered">
              <div className="hero-copy hero-copy-centered">
                <Reveal>
                  <p className="hero-kicker"><span className="status-dot" /> Independent builder · AI & technology</p>
                </Reveal>
                <Reveal delay={0.06}>
                  <h1>Building thoughtful technology.<br /><em>Turning ideas into reality.</em></h1>
                </Reveal>
                <Reveal delay={0.12}>
                  <p className="hero-intro">
                    I’m Samarth Tiwari. I’m interested in what happens when curiosity meets careful engineering. I enjoy exploring practical AI, software and the ideas shaping technology.
                  </p>
                </Reveal>
                <Reveal delay={0.18}>
                  <div className="hero-actions hero-actions-centered">
                    <motion.a href="#static-apex" className="button-primary" whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>View STATIC APEX <ArrowUpRight size={16} /></motion.a>
                    <motion.a href="#about" className="text-link text-link-underlined" whileHover={{ x: 3 }} whileTap={{ scale: 0.98 }}>A little about me <ArrowDownRight size={16} /></motion.a>
                  </div>
                </Reveal>
                <Reveal delay={0.22} className="hero-logo-wrap">
                  <motion.div className="hero-logo-stage" aria-label="Samarth Tiwari personal logo" whileHover={{ y: -6, scale: 1.008 }} transition={{ type: "spring", stiffness: 190, damping: 22 }}>
                    <div className="logo-stage-grid" aria-hidden="true" />
                    <div className="logo-stage-topline"><span>PERSONAL MARK</span></div>
                    <div className="hero-logo-lockup">
                      <Mark large />
                      <div className="hero-logo-wordmark">
                        <span>INDEPENDENT BUILDER</span>
                        <strong>Samarth Tiwari<span>.</span></strong>
                        <small>Ideas into something real.</small>
                      </div>
                    </div>
                    <div className="logo-stage-footer"><span>LEARN</span><i /><span>BUILD</span><i /><span>REFINE</span></div>
                    <div className="logo-stage-accent" aria-hidden="true" />
                  </motion.div>
                  <div className="hero-proof" aria-label="Portfolio highlights">
                    <div><strong>03</strong><span>Areas of interest</span></div>
                  </div>
                </Reveal>
                <Reveal delay={0.28}>
                  <div className="hero-social hero-social-centered">
                    <span>ELSEWHERE</span>
                    <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer"><Youtube size={15} /> YouTube <ArrowUpRight size={12} /></a>
                    <a href="mailto:getsamarthtiwari@gmail.com"><Mail size={15} /> Email <ArrowUpRight size={12} /></a>
                  </div>
                </Reveal>
              </div>
            </div>
            <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="hero-line" /><span>01 / 04</span></div>
          </section>

          <section id="static-apex" aria-label="STATIC APEX" className="relative isolate overflow-x-clip bg-[#F5F8FC] text-[#0B1C33]">
            <div className="mx-auto max-w-7xl px-6 pb-20 pt-24 sm:px-10 sm:pb-28 sm:pt-32">
              <Reveal>
                <div className="mb-14 flex flex-col justify-between gap-5 sm:mb-20 sm:flex-row sm:items-end">
                  <div>
                    <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold tracking-[.24em] text-[#4774A5]"><span className="h-1.5 w-1.5 rounded-full bg-[#36AFC0]" /> IDEAS THAT SHAPE STATIC APEX</p>
                    <h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-semibold leading-[.88] tracking-[-.075em]">STATIC <span className="text-[#397FC2]">APEX</span></h2>
                  </div>
                  <p className="max-w-sm text-sm leading-7 text-slate-600 sm:text-base">The inspirations behind STATIC APEX: modern AI, language models, Tony Stark’s builder mindset, the J.A.R.V.I.S. idea and the principles that shape how I approach building.</p>
                </div>
              </Reveal>

              <HorizontalInspirationGallery />

              <Reveal>
                <div className="mx-auto mt-24 max-w-3xl text-center sm:mt-32">
                  <p className="mb-5 text-[10px] font-semibold tracking-[.26em] text-[#4D84B7]">THE IDEA IS BIGGER THAN THE FRAME</p>
                  <p className="font-display text-3xl font-medium leading-tight tracking-[-.045em] text-[#183452] sm:text-5xl">Inspired by what came before.<br /><span className="text-[#4B8BC7]">Curious about what comes next.</span></p>
                </div>
              </Reveal>
            </div>

            <div className="relative overflow-hidden bg-[#061426] px-6 py-24 text-white sm:py-36">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(44,139,226,.24),transparent_48%),radial-gradient(ellipse_at_50%_100%,rgba(33,196,199,.12),transparent_42%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.10] [background-image:linear-gradient(rgba(128,190,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(128,190,255,.35)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
              <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
                <p className="mb-8 text-[10px] font-semibold tracking-[.3em] text-[#83C9E8]">A GLIMPSE OF WHAT'S POSSIBLE</p>
                <div className="relative mb-10 flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
                  <motion.div aria-hidden="true" className="absolute inset-2 rounded-full border border-[#6BBCEB]/20" animate={{ rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }} />
                  <motion.div aria-hidden="true" className="absolute inset-8 rounded-full border border-dashed border-[#6BBCEB]/25" animate={{ rotate: -360 }} transition={{ duration: 44, repeat: Infinity, ease: 'linear' }} />
                  <motion.div aria-hidden="true" className="absolute inset-[4.5rem] rounded-full border border-[#70D8D0]/30 shadow-[0_0_65px_rgba(65,171,226,.12)] sm:inset-24" animate={{ scale: [1, 1.045, 1], opacity: [.5, .9, .5] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] border border-[#8ACFFF]/30 bg-[#0B2B4B]/80 shadow-[0_0_70px_rgba(55,157,225,.28)] backdrop-blur-xl sm:h-36 sm:w-36">
                    <svg viewBox="0 0 120 120" className="h-16 w-16 sm:h-20 sm:w-20" role="img" aria-label="STATIC APEX symbol">
                      <defs><linearGradient id="apex-final-gradient" x1="12" y1="108" x2="108" y2="12"><stop stopColor="#4B8BFF" /><stop offset="1" stopColor="#5DE0D0" /></linearGradient></defs>
                      <path d="M60 12 108 104H87L60 52 33 104H12L60 12Z" fill="url(#apex-final-gradient)" />
                      <path d="M43 77H77" stroke="#071A33" strokeWidth="7" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <p className="mb-4 text-[10px] font-semibold tracking-[.28em] text-[#82C8E8]">SYSTEM CONCEPT · STATIC APEX</p>
                <h3 className="font-display text-4xl font-semibold tracking-[-.06em] sm:text-6xl">A more thoughtful kind<br />of intelligence.</h3>
                <p className="mt-6 max-w-lg text-sm leading-7 text-slate-300">Inspired by the future-facing imagination of science fiction. Built around curiosity, clarity and possibility.</p>
                <div className="mt-10 flex items-center gap-3 rounded-full border border-[#80C8EF]/20 bg-[#0C2A45]/60 px-5 py-3 text-[10px] font-semibold tracking-[.22em] text-[#A7D9F2]">
                  <motion.span className="h-2 w-2 rounded-full bg-[#63D8C9]" animate={{ opacity: [.35, 1, .35], scale: [.85, 1.15, .85] }} transition={{ duration: 2, repeat: Infinity }} />
                  STATIC APEX · ONLINE IN SPIRIT
                </div>
                <p className="mt-5 text-[10px] tracking-[.14em] text-slate-500">A nod to the J.A.R.V.I.S. idea — an original STATIC APEX identity.</p>
              </div>
            </div>
          </section>

          <section id="focus" className="focus-section section-pad">
            <div className="section-topline">
              <SectionHeading
                label="Areas of interest"
                title={<>Technology, with<br /><em>a clear purpose.</em></>}
                description="The disciplines that shape my approach to building useful technology."
              />
              <span className="section-index">01 — THE FOCUS</span>
            </div>
            <div className="focus-list">
              {focus.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.number} delay={index * 0.06}>
                    <motion.article className="focus-row" whileHover={{ x: 9, y: -2 }} transition={{ type: 'spring', stiffness: 220, damping: 22 }}>
                      <span className="focus-number">{item.number}</span>
                      <span className="focus-icon"><Icon size={22} strokeWidth={1.6} /></span>
                      <div className="focus-text"><h3>{item.title}</h3><p>{item.copy}</p></div>
                      <ArrowUpRight className="focus-arrow" size={20} />
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section id="about" className="about-section section-pad">
            <div className="about-layout">
              <Reveal>
                <p className="eyebrow"><span />Profile</p>
                <h2 className="section-heading">Curious by nature.<br /><em>Focused on building.</em></h2>
                <p className="about-copy">
                  I’m interested in building technology that helps people do more. My focus is practical AI, software and the process of turning complex ideas into clear, useful products.
                </p>
                <p className="about-copy">
                  My approach is grounded in curiosity, research and iteration: understand the problem, explore the possibilities, build carefully and keep improving. This portfolio is a place to share what I’m learning and exploring.
                </p>
                <a href="mailto:getsamarthtiwari@gmail.com" className="text-link about-link">Say hello <ArrowUpRight size={16} /></a>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="about-panel">
                  <div className="about-panel-head"><span>THE WAY I LIKE TO WORK</span><span>ST / NOTES</span></div>
                  <div className="about-step"><span>01</span><div><strong>Stay curious</strong><p>Ask better questions before reaching for an answer.</p></div></div>
                  <div className="about-step"><span>02</span><div><strong>Make it useful</strong><p>Keep the goal clear and the experience simple.</p></div></div>
                  <div className="about-step"><span>03</span><div><strong>Keep improving</strong><p>Test, learn and make the next version better.</p></div></div>
                  <div className="about-panel-foot"><span>LEARN → BUILD → SHARE</span><ArrowUpRight size={17} /></div>
                </div>
              </Reveal>
            </div>
          </section>

          <section id="contact" className="contact-section section-pad">
            <div className="contact-panel">
              <div className="contact-decoration" />
              <Reveal>
                <p className="eyebrow eyebrow-light"><span />Get in touch</p>
                <h2>Let’s make<br /><em>something meaningful.</em></h2>
                <p className="contact-copy">For thoughtful conversations, collaborations or questions about my work, feel free to get in touch.</p>
                <a href="mailto:getsamarthtiwari@gmail.com" className="contact-button"><Mail size={16} /> getsamarthtiwari@gmail.com <ArrowUpRight size={16} /></a>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <a href="#home" className="footer-brand" aria-label="Samarth Tiwari home"><BrandLockup footer /></a>
          <span className="footer-note">Exploring. Building. Improving.</span>
          <div className="footer-links">
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={12} /></a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Samarth Tiwari</span>
          <a href="#home" className="footer-top">Back to top <ArrowUpRight size={13} /></a>
        </footer>
      </div>
    </MotionConfig>
  );
}
