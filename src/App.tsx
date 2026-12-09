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

          <section id="static-apex" aria-label="STATIC APEX" className="relative isolate overflow-hidden bg-[#F4F8FC] text-[#0B1C33]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(77,132,183,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(77,132,183,.055)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
            <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
              <Reveal>
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <p className="flex items-center gap-2 text-[10px] font-bold tracking-[.24em] text-[#4774A5]"><span className="h-1.5 w-1.5 rounded-full bg-[#36AFC0]" /> INDEPENDENT PROJECT</p>
                  <span className="rounded-full border border-[#C9D9E8] bg-white/70 px-4 py-2 text-[9px] font-semibold tracking-[.18em] text-[#58738E]">AN ONGOING EXPLORATION</span>
                </div>
                <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
                  <div>
                    <h2 className="font-display text-[clamp(3.6rem,10vw,8.5rem)] font-semibold leading-[.78] tracking-[-.09em]">STATIC<br /><span className="text-[#397FC2]">APEX</span><span className="text-[#58BFC6]">.</span></h2>
                    <p className="mt-8 max-w-xl text-xl font-medium leading-snug tracking-[-.035em] text-[#244766] sm:text-2xl">An ambitious idea, approached with curiosity, clarity and careful engineering.</p>
                  </div>
                  <div className="max-w-xl lg:pb-2">
                    <p className="text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">STATIC APEX is my personal exploration of what thoughtful, intelligent software could become. It brings together my interests in AI, engineering and product design — with a focus on turning a complex idea into something practical and meaningful.</p>
                    <a href="#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#0B2947] px-6 py-3.5 text-xs font-semibold tracking-wide text-white transition duration-300 hover:-translate-y-1 hover:bg-[#17466F]">Talk about the project <ArrowUpRight size={16} /></a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="relative mt-16 overflow-hidden rounded-[1.75rem] bg-[#071B30] px-6 py-9 text-white shadow-[0_30px_90px_-42px_rgba(9,38,68,.55)] sm:mt-24 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_15%,rgba(61,151,221,.28),transparent_38%),radial-gradient(ellipse_at_10%_100%,rgba(44,190,190,.12),transparent_40%)]" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.12] [background-image:linear-gradient(rgba(128,190,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(128,190,255,.35)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:radial-gradient(ellipse_at_75%_45%,black,transparent_72%)]" />
                  <div className="relative grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
                    <div className="flex items-center gap-5 sm:gap-7">
                      <motion.div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-[1.6rem] border border-[#83C9E8]/25 bg-[#0D3152]/75 shadow-[0_0_55px_rgba(61,151,221,.18)] sm:h-32 sm:w-32" whileHover={{ rotate: -4, scale: 1.04 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem]" role="img" aria-label="STATIC APEX symbol">
                          <defs><linearGradient id="apex-showcase-gradient" x1="12" y1="108" x2="108" y2="12"><stop stopColor="#4B8BFF" /><stop offset="1" stopColor="#5DE0D0" /></linearGradient></defs>
                          <path d="M60 12 108 104H87L60 52 33 104H12L60 12Z" fill="url(#apex-showcase-gradient)" />
                          <path d="M43 77H77" stroke="#071A33" strokeWidth="7" strokeLinecap="round" />
                        </svg>
                      </motion.div>
                      <div>
                        <p className="text-[9px] font-semibold tracking-[.24em] text-[#83C9E8]">THE CENTRAL IDEA</p>
                        <p className="mt-2 font-display text-2xl font-semibold tracking-[-.05em] sm:text-3xl">Make complexity<br />feel simple.</p>
                      </div>
                    </div>
                    <div className="grid gap-7 sm:grid-cols-3 sm:gap-6">
                      <div className="border-t border-white/15 pt-5">
                        <span className="text-[10px] font-bold tracking-[.2em] text-[#75C8E2]">01</span>
                        <h3 className="mt-3 text-base font-semibold">Curiosity</h3>
                        <p className="mt-2 text-xs leading-6 text-slate-300">Ask better questions and explore what could be possible.</p>
                      </div>
                      <div className="border-t border-white/15 pt-5">
                        <span className="text-[10px] font-bold tracking-[.2em] text-[#75C8E2]">02</span>
                        <h3 className="mt-3 text-base font-semibold">Engineering</h3>
                        <p className="mt-2 text-xs leading-6 text-slate-300">Turn ideas into considered, dependable work.</p>
                      </div>
                      <div className="border-t border-white/15 pt-5">
                        <span className="text-[10px] font-bold tracking-[.2em] text-[#75C8E2]">03</span>
                        <h3 className="mt-3 text-base font-semibold">Purpose</h3>
                        <p className="mt-2 text-xs leading-6 text-slate-300">Keep usefulness and clarity at the centre.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-[9px] font-semibold tracking-[.2em] text-[#7890A8]">
                <span>STATIC APEX / PERSONAL PROJECT</span>
                <span>LEARN · EXPLORE · BUILD</span>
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
