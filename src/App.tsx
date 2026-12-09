import { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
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

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell min-h-screen overflow-hidden bg-white text-slate-950">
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

          <section id="static-apex" aria-label="STATIC APEX" className="relative isolate overflow-hidden bg-[#F5F8FC] text-[#0B1C33]">
            <div className="mx-auto max-w-7xl px-6 pb-20 pt-24 sm:px-10 sm:pb-28 sm:pt-32">
              <Reveal>
                <div className="mb-14 flex flex-col justify-between gap-5 sm:mb-20 sm:flex-row sm:items-end">
                  <div>
                    <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold tracking-[.24em] text-[#4774A5]"><span className="h-1.5 w-1.5 rounded-full bg-[#36AFC0]" /> AN OPEN COLLECTION OF INFLUENCES</p>
                    <h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-semibold leading-[.88] tracking-[-.075em]">STATIC <span className="text-[#397FC2]">APEX</span></h2>
                  </div>
                  <p className="max-w-sm text-sm leading-7 text-slate-600 sm:text-base">A collection of people, ideas and moments that remind us how far curiosity can take us.</p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-7">
                <Reveal className="md:col-span-7">
                  <article className="group overflow-hidden rounded-[1.6rem] bg-white shadow-[0_18px_60px_-38px_rgba(20,55,95,.35)]">
                    <div className="relative aspect-[1.28/1] overflow-hidden bg-[#DCE7F2]">
                      <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Einstein.jpg" alt="Archival portrait of Albert Einstein" loading="lazy" className="h-full w-full object-cover object-center grayscale transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]" />
                      <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/80 px-3 py-1.5 text-[9px] font-semibold tracking-[.2em] text-slate-700 backdrop-blur">01 / THINKERS</span>
                    </div>
                    <div className="flex items-end justify-between gap-4 p-5 sm:p-7">
                      <div><p className="mb-2 text-[10px] font-semibold tracking-[.2em] text-[#4D84B7]">ALBERT EINSTEIN</p><h3 className="text-xl font-medium tracking-tight sm:text-2xl">Question what you know.</h3></div>
                      <a href="https://commons.wikimedia.org/wiki/File:Einstein.jpg" target="_blank" rel="noreferrer" className="shrink-0 text-[10px] text-slate-400 underline underline-offset-4">Image source</a>
                    </div>
                  </article>
                </Reveal>

                <Reveal delay={0.08} className="md:col-span-5 md:mt-24">
                  <article className="group overflow-hidden rounded-[1.6rem] bg-white shadow-[0_18px_60px_-38px_rgba(20,55,95,.35)]">
                    <div className="relative aspect-[.95/1] overflow-hidden bg-[#E5EAF0]">
                      <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Ada_Lovelace_portrait.jpg" alt="Portrait of Ada Lovelace by Alfred Edward Chalon" loading="lazy" className="h-full w-full object-cover object-[center_28%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]" />
                      <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/80 px-3 py-1.5 text-[9px] font-semibold tracking-[.2em] text-slate-700 backdrop-blur">02 / FIRST PRINCIPLES</span>
                    </div>
                    <div className="p-5 sm:p-7"><p className="mb-2 text-[10px] font-semibold tracking-[.2em] text-[#4D84B7]">ADA LOVELACE</p><h3 className="text-xl font-medium tracking-tight sm:text-2xl">Imagine what does not exist yet.</h3><a href="https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg" target="_blank" rel="noreferrer" className="mt-4 inline-block text-[10px] text-slate-400 underline underline-offset-4">Image source · Public domain</a></div>
                  </article>
                </Reveal>

                <Reveal delay={0.05} className="md:col-span-5">
                  <article className="group overflow-hidden rounded-[1.6rem] bg-white shadow-[0_18px_60px_-38px_rgba(20,55,95,.35)]">
                    <div className="relative aspect-[1.08/1] overflow-hidden bg-[#DCE4EA]">
                      <img src="https://commons.wikimedia.org/wiki/Special:FilePath/NSRW_Tesla_Nikola.jpg" alt="Archival portrait of Nikola Tesla" loading="lazy" className="h-full w-full object-cover object-center grayscale transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]" />
                      <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/80 px-3 py-1.5 text-[9px] font-semibold tracking-[.2em] text-slate-700 backdrop-blur">03 / INVENTION</span>
                    </div>
                    <div className="p-5 sm:p-7"><p className="mb-2 text-[10px] font-semibold tracking-[.2em] text-[#4D84B7]">NIKOLA TESLA</p><h3 className="text-xl font-medium tracking-tight sm:text-2xl">Think beyond the possible.</h3><a href="https://en.wikisource.org/wiki/File:NSRW_Tesla_Nikola.jpg" target="_blank" rel="noreferrer" className="mt-4 inline-block text-[10px] text-slate-400 underline underline-offset-4">Image source · Public domain</a></div>
                  </article>
                </Reveal>

                <Reveal delay={0.1} className="md:col-span-7 md:mt-20">
                  <article className="group overflow-hidden rounded-[1.6rem] bg-white shadow-[0_18px_60px_-38px_rgba(20,55,95,.35)]">
                    <div className="relative aspect-[1.4/1] overflow-hidden bg-[#D9E2EC]">
                      <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Babbage_Difference_Engine.jpg" alt="Charles Babbage Difference Engine No. 2" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
                      <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/80 px-3 py-1.5 text-[9px] font-semibold tracking-[.2em] text-slate-700 backdrop-blur">04 / THE MACHINES THAT CAME BEFORE</span>
                    </div>
                    <div className="p-5 sm:p-7"><p className="mb-2 text-[10px] font-semibold tracking-[.2em] text-[#4D84B7]">CHARLES BABBAGE'S DIFFERENCE ENGINE</p><h3 className="text-xl font-medium tracking-tight sm:text-2xl">Every new era begins with an idea.</h3><a href="https://commons.wikimedia.org/wiki/File:Babbage_Difference_Engine.jpg" target="_blank" rel="noreferrer" className="mt-4 inline-block text-[10px] text-slate-400 underline underline-offset-4">Photo: Geni · CC BY-SA 4.0</a></div>
                  </article>
                </Reveal>

                <Reveal className="md:col-span-12 md:mt-5">
                  <article className="group relative overflow-hidden rounded-[1.6rem] bg-[#071A33] text-white">
                    <div className="relative aspect-[1.7/1] max-h-[570px] overflow-hidden">
                      <img src="https://assets.science.nasa.gov/dynamicimage/assets/science/esd/climate/2023/12/August-2013_1920x1200.jpg" alt="Earth rising above the lunar horizon, photographed during Apollo 8" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.025]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06172B]/85 via-transparent to-[#06172B]/10" />
                      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                        <p className="mb-3 text-[10px] font-semibold tracking-[.24em] text-[#A8D8F4]">05 / A DIFFERENT PERSPECTIVE · NASA / APOLLO 8</p>
                        <h3 className="max-w-2xl font-display text-3xl font-medium leading-tight tracking-[-.04em] sm:text-5xl">Sometimes, all it takes is seeing the world differently.</h3>
                        <a href="https://science.nasa.gov/resource/image-earthrise/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-[10px] text-white/70 underline underline-offset-4">Explore the original image</a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>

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
