import { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Layers3,
  Mail, Menu, Rocket, X, Youtube,
} from 'lucide-react';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const focus = [
  { number: '01', icon: BrainCircuit, title: 'Artificial intelligence', copy: 'Exploring how intelligent systems can solve useful, real-world problems.' },
  { number: '02', icon: Code2, title: 'Software & technology', copy: 'Learning by designing, building and improving digital experiences.' },
  { number: '03', icon: Layers3, title: 'Product thinking', copy: 'Turning ambitious ideas into focused products people can actually use.' },
];

const projects = [
  {
    number: '01',
    name: 'STATIC APEX',
    category: 'Personal AI system',
    status: 'In development',
    copy: 'A privacy-first personal AI system designed around a local, offline core and a carefully controlled one-way gateway for world updates.',
    tags: ['Local-first AI', 'Privacy', 'System design'],
    icon: BrainCircuit,
    theme: 'blue',
  },
  {
    number: '02',
    name: 'Personal portfolio',
    category: 'Digital experience',
    status: 'Live',
    copy: 'A home for my work, experiments and learning journey — built to evolve as I make and share more things.',
    tags: ['Web design', 'Frontend', 'Personal brand'],
    icon: Code2,
    theme: 'white',
  },
];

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

function Mark() {
  return <span className="brand-mark" aria-hidden="true">S<span>.</span></span>;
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
            <a href="#home" className="brand" aria-label="Samarth Tiwari home">
              <Mark />
              <span>Samarth Tiwari</span>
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
            <div className="hero-inner">
              <div className="hero-copy">
                <Reveal>
                  <p className="hero-kicker"><span className="status-dot" /> Exploring AI, technology & ideas</p>
                </Reveal>
                <Reveal delay={0.06}>
                  <h1>I’m curious about what’s possible. <em>I’m here to build it.</em></h1>
                </Reveal>
                <Reveal delay={0.12}>
                  <p className="hero-intro">
                    I’m Samarth — exploring artificial intelligence, software and product development. This is where I share what I’m learning, what I’m building and what comes next.
                  </p>
                </Reveal>
                <Reveal delay={0.18}>
                  <div className="hero-actions">
                    <a href="#work" className="button-primary">Explore my work <ArrowUpRight size={16} /></a>
                    <a href="#about" className="text-link">A little about me <ArrowDownRight size={16} /></a>
                  </div>
                </Reveal>
                <Reveal delay={0.24}>
                  <div className="hero-social">
                    <span>FOLLOW THE JOURNEY</span>
                    <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer"><Youtube size={15} /> YouTube <ArrowUpRight size={12} /></a>
                    <a href="mailto:getsamarthtiwari@gmail.com"><Mail size={15} /> Email <ArrowUpRight size={12} /></a>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.12} className="hero-art-wrap">
                <div className="hero-art">
                  <div className="art-topline"><span>INDEPENDENTLY CURIOUS</span><span>ST / 001</span></div>
                  <div className="art-orbit orbit-one" />
                  <div className="art-orbit orbit-two" />
                  <div className="art-glow" />
                  <div className="art-monogram">S<span>.</span></div>
                  <div className="art-caption"><span>IDEAS INTO</span><strong>Something real.</strong></div>
                  <div className="art-side-label">LEARN · BUILD · REFINE</div>
                </div>
                <div className="floating-note"><span className="note-dot" /><span>Currently building</span><strong>STATIC APEX</strong></div>
              </Reveal>
            </div>
            <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="hero-line" /><span>01 / 04</span></div>
          </section>

          <section id="focus" className="focus-section section-pad">
            <div className="section-topline">
              <SectionHeading
                label="What I'm up to"
                title={<>Learning out loud.<br /><em>Building with purpose.</em></>}
                description="A few areas I keep coming back to — and the ideas I’m putting time into."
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
                title={<>A few things<br /><em>taking shape.</em></>}
                description="Projects I’m working on and the ideas behind them. I’ll add more as they become ready to share."
              />
              <span className="section-index">02 — THE WORK</span>
            </div>

            <div className="project-grid">
              {projects.map((project, index) => {
                const Icon = project.icon;
                return (
                  <Reveal key={project.number} delay={index * 0.08}>
                    <motion.article className={'project-card project-' + project.theme} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 220, damping: 22 }}>
                      <div className="project-visual">
                        <div className="project-visual-top"><span>{project.category}</span><span>{project.number}</span></div>
                        <div className="project-visual-shape"><div className="shape-ring ring-a" /><div className="shape-ring ring-b" /><Icon size={58} strokeWidth={1.15} /></div>
                        <span className="project-status"><i />{project.status}</span>
                      </div>
                      <div className="project-content">
                        <div className="project-title-row"><h3>{project.name}</h3><span>{project.number}</span></div>
                        <p>{project.copy}</p>
                        <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                        <a className="project-link" href={project.theme === 'blue' ? 'mailto:getsamarthtiwari@gmail.com?subject=STATIC%20APEX' : 'https://www.samarthtiwari.com'} target={project.theme === 'white' ? '_blank' : undefined} rel={project.theme === 'white' ? 'noreferrer' : undefined}>
                          {project.theme === 'blue' ? 'Ask me about the project' : 'Visit the website'} <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section id="about" className="about-section section-pad">
            <div className="about-layout">
              <Reveal>
                <p className="eyebrow"><span />A little about me</p>
                <h2 className="section-heading">Still learning.<br /><em>Always building.</em></h2>
                <p className="about-copy">
                  I’m interested in how technology can make people more capable — from useful AI systems to thoughtful software and products.
                </p>
                <p className="about-copy">
                  I enjoy starting with a question, understanding how things work and then trying to make something real. This site is a record of that process: the experiments, the projects and the progress along the way.
                </p>
                <a href="mailto:getsamarthtiwari@gmail.com" className="text-link about-link">Say hello <ArrowUpRight size={16} /></a>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="about-panel">
                  <div className="about-panel-head"><span>THE WAY I LIKE TO WORK</span><span>ST / NOTES</span></div>
                  <div className="about-step"><span>01</span><div><strong>Stay curious</strong><p>Ask better questions before reaching for an answer.</p></div></div>
                  <div className="about-step"><span>02</span><div><strong>Make it useful</strong><p>Keep the goal clear and the experience simple.</p></div></div>
                  <div className="about-step"><span>03</span><div><strong>Keep improving</strong><p>Test, learn and make the next version better.</p></div></div>
                  <div className="about-panel-foot"><span>IDEAS → EXPERIMENTS → PRODUCTS</span><ArrowUpRight size={17} /></div>
                </div>
              </Reveal>
            </div>
          </section>

          <section id="contact" className="contact-section section-pad">
            <div className="contact-panel">
              <div className="contact-decoration" />
              <Reveal>
                <p className="eyebrow eyebrow-light"><span />Get in touch</p>
                <h2>Have something<br /><em>interesting in mind?</em></h2>
                <p className="contact-copy">I’m always glad to hear about interesting ideas, thoughtful projects and new things to learn.</p>
                <a href="mailto:getsamarthtiwari@gmail.com" className="contact-button"><Mail size={16} /> getsamarthtiwari@gmail.com <ArrowUpRight size={16} /></a>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <a href="#home" className="footer-brand"><Mark /><span>Samarth Tiwari</span></a>
          <span className="footer-note">Exploring. Building. Improving.</span>
          <div className="footer-links">
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={12} /></a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Samarth Tiwari</span>
        </footer>
      </div>
    </MotionConfig>
  );
}
