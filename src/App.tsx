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
    number: '02', category: 'SUPERCOMPUTING', name: 'THE MACHINES BEHIND THE BREAKTHROUGHS',
    line: 'Big ideas need extraordinary computing.',
    connection: 'Modern supercomputers show the scale of engineering behind scientific discovery and advanced AI.',
    visual: 'supercomputer', credit: 'REAL SUPERCOMPUTING FACILITY · VISUAL REFERENCE',
  },
  {
    number: '03', category: 'RESEARCH & INNOVATION', name: 'WHERE THE NEXT IDEAS TAKE SHAPE',
    line: 'Experimentation turns possibility into progress.',
    connection: 'Research labs bring people, hardware and imagination together. They represent the patience and precision behind meaningful innovation.',
    visual: 'lab', credit: 'ENGINEERING RESEARCH · VISUAL REFERENCE',
  },
  {
    number: '04', category: 'SOFTWARE & ENGINEERING', name: 'BUILD, TEST, REFINE',
    line: 'Every useful experience begins with thoughtful work.',
    connection: 'A developer workspace represents the everyday craft behind ambitious technology: writing, testing, learning and improving.',
    visual: 'coding', credit: 'DEVELOPMENT WORKSPACE · VISUAL REFERENCE',
  },
  {
    number: '05', category: 'TONY STARK', name: 'THINK LIKE A BUILDER',
    line: 'Imagine it. Engineer it. Improve it.',
    connection: 'Tony Stark represents the maker mindset: curiosity, experimentation, ambitious ideas and the determination to turn concepts into working technology.',
    visual: 'stark', credit: 'TONY STARK · IRON MAN FILM STILL',
  },
  {
    number: '06', category: 'J.A.R.V.I.S.', name: 'A MORE NATURAL WAY TO INTERACT',
    line: 'Technology should feel capable, clear and intuitive.',
    connection: 'J.A.R.V.I.S. is the fictional reference point: an intelligent assistant that feels present and seamlessly integrated. STATIC APEX is our own independent interpretation of that ambition.',
    visual: 'jarvis', credit: 'J.A.R.V.I.S. · IRON MAN FILM STILL',
  },
  {
    number: '07', category: 'THE IRON MAN IDEA', name: 'INSPIRED BY IMAGINATION',
    line: 'A reminder that the future starts as an idea.',
    connection: 'The Iron Man story captures the imagination that drives this project: explore what might be possible, then work carefully to make something real.',
    visual: 'finale', credit: 'IRON MAN · MARVEL FILM STILL',
  },
];

function ApexVisual({ type }: { type: string }) {
  const visuals: Record<string, { sources: string[]; alt: string }> = {
    intelligence: {
      sources: [
        'https://colocation.yotta.com/wp-content/uploads/2025/02/How-AI-and-ML-Are-Shaping-Data-Center-Infrastructure-and-Operations.jpg',
        'https://cdn.prod.website-files.com/688af3c3b556a2c3deb298c0/6967ed68c75ae1f9a5f340c1_AI%20Cluster.webp',
      ],
      alt: 'AI-ready data centre with a blue-lit neural network visualisation',
    },
    supercomputer: {
      sources: [
        'https://tacc.utexas.edu/media/filer_public_thumbnails/filer_public/de/62/de62fcc2-a4b8-4158-ac70-6fa067f793ac/frontera-row.jpg__992x992_q85_subsampling-2.jpg',
        'https://static.scientificamerican.com/sciam/cache/file/A057E419-FAE5-4072-9BF11CAE1A8A5206_source.jpg?w=1350',
      ],
      alt: 'Rows of compute racks inside the Frontera supercomputer facility',
    },
    lab: {
      sources: [
        'https://www.phytium.com.cn/media/ckeditor/2026/04/23/b01001c6f8caaab6cd8a6d3b2650ef1f.jpg',
        'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1800&q=85',
      ],
      alt: 'Engineers collaborating on hardware testing in a research laboratory',
    },
    coding: {
      sources: [
        'https://cdn.radancy.eu/company/2743/cms/img/content-pages/tech-digital-data/tech-digital-data-our-tech-stack.jpg',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=85',
      ],
      alt: 'Developer workstation with code displayed on multiple screens',
    },
    stark: {
      sources: [
        'https://cdn.marvel.com/content/2x/002irm_ons_inl_14.jpg',
        'https://m.media-amazon.com/images/M/MV5BMTQ5MjUyNTY5NV5BMl5BanBnXkFtZTcwMzUyNTIzMw%40%40._V1_FMjpg_UX1000_.jpg',
      ],
      alt: 'Tony Stark working on Iron Man armour in his workshop',
    },
    jarvis: {
      sources: [
        'https://www.focus.it/site_stored/imgs/0004/047/jarvis.1020x680.jpg',
        'https://deusens.com/uploads/blog/2022/04/interfaz-de-hologramas-iron-man.webp',
      ],
      alt: 'Tony Stark interacting with a holographic JARVIS interface',
    },
    finale: {
      sources: [
        'https://www.latimes.com/projects/la_et_stan_lee_timeline_obituary/static/img/Iron_man_movie.jpg',
        'https://sinetopya.com/content/images/2025/03/tony-afganistan--jensen.jpg',
      ],
      alt: 'Iron Man in red and gold armour, representing the film inspiration behind the project',
    },
  };
  const visual = visuals[type] ?? visuals.intelligence;
  const [sourceIndex, setSourceIndex] = useState(0);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#071B30]">
      <img
        key={visual.sources[sourceIndex]}
        src={visual.sources[sourceIndex]}
        alt={visual.alt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
        onError={() => setSourceIndex((current) => Math.min(current + 1, visual.sources.length - 1))}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06172B]/70 via-transparent to-[#06172B]/10" />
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
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-85.7142857%']);

  return (
    <>
      {/* Mobile: natural vertical cards. No pinned horizontal scroll or clipped copy. */}
      <div className="grid gap-5 lg:hidden">
        {inspirationSlides.map((slide) => (
          <article key={slide.number} className="overflow-hidden rounded-[1.35rem] border border-[#DCE7F1] bg-white shadow-[0_14px_40px_-28px_rgba(20,55,95,.35)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071B30]">
              <ApexVisual type={slide.visual} />
              <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-3 py-2 text-[9px] font-semibold tracking-[.18em] text-[#183452]">{slide.number} / 05</span>
            </div>
            <div className="px-5 pb-6 pt-5">
              <p className="mb-3 flex items-center gap-2 text-[9px] font-semibold tracking-[.2em] text-[#4774A5]"><span className="h-1.5 w-1.5 rounded-full bg-[#36AFC0]" />{slide.category}</p>
              <h3 className="font-display text-[clamp(2rem,9vw,3rem)] font-semibold leading-[.98] tracking-[-.065em] text-[#0B1C33]">{slide.name}</h3>
              <p className="mt-4 text-lg font-medium leading-snug tracking-[-.03em] text-[#397FC2]">{slide.line}</p>
              <div className="mt-5 border-l-2 border-[#58BFC6] pl-4">
                <p className="mb-2 text-[9px] font-bold tracking-[.18em] text-[#4774A5]">THE STATIC APEX CONNECTION</p>
                <p className="text-[13px] leading-6 text-[#526579]">{slide.connection}</p>
              </div>
              <p className="mt-5 text-[9px] font-semibold tracking-[.14em] text-slate-500">{slide.credit}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Desktop: retain the full-screen pinned horizontal storytelling sequence. */}
      <div ref={galleryRef} className="relative left-1/2 hidden h-[700vh] w-screen -translate-x-1/2 lg:block">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <motion.div style={{ x }} className="flex h-full w-[700vw] will-change-transform">
            {inspirationSlides.map((slide) => (
              <article key={slide.number} className="relative flex h-full w-screen min-w-[100vw] items-center justify-center overflow-hidden px-5 py-20 sm:px-10 lg:px-16">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(90,151,205,.13),transparent_48%)]" />
                <div className="relative grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
                  <div className="relative order-2 overflow-hidden rounded-[1.4rem] bg-[#DCE7F2] shadow-[0_28px_90px_-42px_rgba(20,55,95,.42)] lg:order-1">
                    <div className="relative aspect-[1.16/1] h-[58svh] max-h-[58svh] w-full overflow-hidden rounded-[1.4rem] bg-[#EAF2F9] shadow-[0_28px_90px_-42px_rgba(20,55,95,.42)]">
                      <ApexVisual type={slide.visual} />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06172B]/20 via-transparent to-white/5" />
                      <span className="absolute left-6 top-6 rounded-full border border-white/60 bg-white/85 px-3 py-2 text-[9px] font-semibold tracking-[.2em] text-[#183452] backdrop-blur">{slide.number} / 05</span>
                      <span className="absolute bottom-6 right-6 text-[9px] font-medium tracking-[.18em] text-white/90">STATIC APEX / {slide.credit}</span>
                    </div>
                  </div>
                  <div className="order-1 flex flex-col justify-center lg:order-2">
                    <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold tracking-[.24em] text-[#4774A5]"><span className="h-1.5 w-1.5 rounded-full bg-[#36AFC0]" />{slide.category}</p>
                    <p className="mb-4 text-[10px] font-semibold tracking-[.22em] text-[#7C91A8]">AN IDEA THAT SHAPES THE VISION</p>
                    <h3 className="max-w-2xl font-display text-[clamp(2.5rem,6.5vw,6.2rem)] font-semibold leading-[.94] tracking-[-.075em] text-[#0B1C33]">{slide.name}</h3>
                    <p className="mt-8 max-w-xl text-3xl font-medium leading-snug tracking-[-.035em] text-[#397FC2]">{slide.line}</p>
                    <div className="mt-8 max-w-xl border-l-2 border-[#58BFC6] pl-4">
                      <p className="mb-2 text-[9px] font-bold tracking-[.2em] text-[#4774A5]">THE STATIC APEX CONNECTION</p>
                      <p className="text-base leading-7 text-[#526579]">{slide.connection}</p>
                    </div>
                    <p className="mt-7 w-fit text-[10px] font-semibold tracking-[.16em] text-slate-500">{slide.credit}</p>
                    <div className="mt-14 flex items-center gap-3 text-[9px] font-semibold tracking-[.2em] text-[#7890A8]"><span className="h-px w-10 bg-[#9DB8D1]" />SCROLL TO CONTINUE</div>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
          <div className="pointer-events-none absolute bottom-7 left-10 right-10 flex items-center justify-between text-[9px] font-semibold tracking-[.2em] text-[#7189A2]">
            <span>AI · IDEAS · INSPIRATION</span><span>01 — 07</span>
          </div>
        </div>
      </div>
    </>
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
