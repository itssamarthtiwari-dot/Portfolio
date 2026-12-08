import { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, ArrowLeftRight, BrainCircuit, Code2, Cpu, Layers3, Mail, Menu, UserRoundCheck, X, Youtube,
} from 'lucide-react';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Focus', href: '#focus' },
  { label: 'Inside APEX', href: '#apex-blueprint' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const focus = [
  { number: '01', icon: BrainCircuit, title: 'AI & intelligent systems', copy: 'Exploring practical applications of AI, with an emphasis on usefulness, privacy and thoughtful design.' },
  { number: '02', icon: Code2, title: 'Software development', copy: 'Developing the technical skills to turn ideas into reliable, well-crafted digital experiences.' },
  { number: '03', icon: Layers3, title: 'Product design & thinking', copy: 'Shaping ideas around clear problems, considered decisions and useful outcomes.' },
];

const project = {
  name: 'STATIC APEX',
  category: 'Flagship project · Personal AI system',
  status: 'In development',
  copy: 'A privacy-first personal AI system designed around a local, offline core, user-controlled memory and a carefully controlled one-way gateway for world updates.',
  tags: ['Local-first AI', 'Privacy by design', 'Adaptive intelligence'],
};

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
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

const ambientBars = Array.from({ length: 180 }, (_, index) => index);

function AmbientBars() {
  return (
    <div className="ambient-bars" aria-hidden="true">
      {ambientBars.map((bar) => (
        <span className="ambient-bar-cell" key={bar}>
          <i />
        </span>
      ))}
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
            <AmbientBars />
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
                    I’m Samarth Tiwari. I’m interested in what happens when ambitious ideas meet careful engineering. I explore practical AI and software, then turn that curiosity into focused projects — starting with STATIC APEX.
                  </p>
                </Reveal>
                <Reveal delay={0.18}>
                  <div className="hero-actions hero-actions-centered">
                    <motion.a href="#work" className="button-primary" whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>Explore STATIC APEX <ArrowUpRight size={16} /></motion.a>
                    <motion.a href="#about" className="text-link text-link-underlined" whileHover={{ x: 3 }} whileTap={{ scale: 0.98 }}>A little about me <ArrowDownRight size={16} /></motion.a>
                  </div>
                </Reveal>
                <Reveal delay={0.22} className="hero-logo-wrap">
                  <motion.div className="hero-logo-stage" aria-label="Samarth Tiwari personal logo" whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 220, damping: 24 }}>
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
                    <div><strong>01</strong><span>Flagship project</span></div>
                    <div><strong>03</strong><span>Areas of focus</span></div>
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
            <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="hero-line" /><span>01 / 05</span></div>
          </section>

          <section id="focus" className="focus-section section-pad">
            <AmbientBars />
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
                    <motion.article className="focus-row" whileHover={{ x: 7 }} transition={{ type: 'spring', stiffness: 240, damping: 24 }}>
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

          <section id="work" className="work-section section-pad">
            <div className="section-topline">
              <SectionHeading
                label="Selected work"
                title={<>A long-term project.<br /><em>Designed with intent.</em></>}
                description="The primary project currently in development."
              />
              <span className="section-index">02 — THE WORK</span>
            </div>

            <Reveal className="project-feature-wrap">
              <motion.article className="project-feature" whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 220, damping: 22 }}>
                <div className="project-feature-visual">
                  <div className="feature-grid" />
                  <span className="feature-label">PRIVATE BY DESIGN</span>
                  <div className="feature-orbit feature-orbit-a" />
                  <div className="feature-orbit feature-orbit-b" />
                  <div className="feature-core"><span>APEX</span><small>PRIVATE SYSTEM</small></div>
                  
                </div>
                <div className="project-feature-content">
                  <div className="feature-meta"><span>{project.category}</span><span className="project-status"><i />{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.copy}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <details className="project-details">
                    <summary>Explore the project direction <ArrowDownRight size={15} /></summary>
                    <div className="project-details-grid">
                      <div><span>01 / FOUNDATION</span><h4>Local-first by design</h4><p>The core assistant is intended to run privately on the user's own device, without depending on a constant cloud connection.</p></div>
                      <div><span>02 / PERSONAL CONTEXT</span><h4>User-controlled memory</h4><p>Personal context is designed to remain reviewable and under the user's control, with approval for sensitive or uncertain details.</p></div>
                      <div><span>03 / WORLD UPDATES</span><h4>A one-way gateway</h4><p>Curated information can be brought in through a separate update path while the core system remains offline.</p></div>
                    </div>
                    <p className="project-details-note">These are design goals for a system in development, not claims that every feature is already complete.</p>
                  </details>
                  <a className="project-link" href="mailto:getsamarthtiwari@gmail.com?subject=STATIC%20APEX">
                    Ask me about STATIC APEX <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.article>
            </Reveal>
          </section>

          <section id="apex-blueprint" className="apex-blueprint-section section-pad">
            <div className="section-topline">
              <SectionHeading
                label="Inside STATIC APEX"
                title={<>A considered system.<br /><em>Privacy at its centre.</em></>}
                description="A visual overview of the architecture direction — what belongs on the device, what stays under user control and how outside information is handled."
              />
              <span className="section-index">03 — THE SYSTEM</span>
            </div>

            <Reveal className="apex-blueprint-panel">
              <div className="apex-blueprint-meta">
                <span>CONCEPTUAL ARCHITECTURE</span>
                <span>DESIGN DIRECTION · NOT YET IMPLEMENTED</span>
              </div>
              <div className="apex-flow">
                <article className="apex-node">
                  <span className="apex-node-index">01 / CORE</span>
                  <span className="apex-node-icon"><Cpu size={21} strokeWidth={1.6} /></span>
                  <h3>Offline core</h3>
                  <p>The assistant is designed to run on the dedicated device without relying on a constant cloud connection.</p>
                </article>
                <span className="apex-flow-connector" aria-hidden="true"><ArrowRight size={19} /><small>LOCAL</small></span>
                <article className="apex-node">
                  <span className="apex-node-index">02 / PERSONAL CONTEXT</span>
                  <span className="apex-node-icon"><UserRoundCheck size={21} strokeWidth={1.6} /></span>
                  <h3>Approved memory</h3>
                  <p>Personal context remains reviewable and user-controlled, with approval for sensitive or uncertain details.</p>
                </article>
              </div>
              <div className="apex-gateway">
                <div className="apex-gateway-icon"><ArrowLeftRight size={19} /></div>
                <div className="apex-gateway-copy">
                  <span>SEPARATE UPDATE PATH</span>
                  <h3>One-way world-update gateway</h3>
                  <p>Relevant outside information is curated before it reaches the offline core. The core itself does not become continuously online.</p>
                </div>
                <span className="apex-gateway-flow">WORLD UPDATES <i /> REVIEWED <i /> OFFLINE CORE</span>
              </div>
              <p className="apex-blueprint-footnote">This diagram describes the intended design, not completed or currently operating functionality.</p>
            </Reveal>

            <div className="apex-journal">
              <div className="apex-journal-heading">
                <div>
                  <p className="eyebrow"><span />Build journal</p>
                  <h3>From a clear idea to a working system.</h3>
                </div>
                <span className="apex-journal-index">PROJECT NOTES / 01—03</span>
              </div>
              <div className="apex-journal-grid">
                <article className="apex-journal-card">
                  <span>01 / DIRECTION</span>
                  <h4>Define the product</h4>
                  <p>Establish the purpose, privacy boundaries and the everyday problems STATIC APEX should solve.</p>
                  <small className="apex-journal-status">Direction established</small>
                </article>
                <article className="apex-journal-card">
                  <span>02 / ARCHITECTURE</span>
                  <h4>Map the system</h4>
                  <p>Plan the offline core, approval-based memory and isolated one-way update gateway before implementation.</p>
                  <small className="apex-journal-status">Architecture planning</small>
                </article>
                <article className="apex-journal-card">
                  <span>03 / NEXT MILESTONE</span>
                  <h4>Build and validate</h4>
                  <p>Turn the specification into small working parts, then test reliability, privacy and real-world usefulness.</p>
                  <small className="apex-journal-status is-next">Upcoming</small>
                </article>
              </div>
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
                  My approach is grounded in curiosity, research and iteration: understand the problem, explore the possibilities, build carefully and keep improving. This portfolio documents that process and the progress of STATIC APEX.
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
