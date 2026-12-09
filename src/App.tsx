import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Code2, ExternalLink,
  Github, Layers3, Mail, Menu, Search, Send, X, Youtube,
} from 'lucide-react';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Focus', href: '#focus' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const focus = [
  { number: '01', icon: BrainCircuit, title: 'AI & intelligent systems', copy: 'Exploring practical applications of AI, with an emphasis on usefulness, privacy and thoughtful design.' },
  { number: '02', icon: Code2, title: 'Software development', copy: 'Developing the technical skills to turn ideas into reliable, well-crafted digital experiences.' },
  { number: '03', icon: Layers3, title: 'Product design & thinking', copy: 'Shaping ideas around clear problems, considered decisions and useful outcomes.' },
];

const technologies = ['React', 'TypeScript', 'Vite', 'Framer Motion', 'Tailwind CSS', 'Lucide'];

const searchItems = [
  { title: 'Home', description: 'Introduction and personal identity', href: '#home', keywords: 'intro samarth' },
  { title: 'Selected work', description: 'Portfolio website case study and source code', href: '#work', keywords: 'project portfolio case study github' },
  { title: 'Areas of interest', description: 'AI, software development and product thinking', href: '#focus', keywords: 'skills interests ai software design' },
  { title: 'Website toolkit', description: 'Technologies used to build this website', href: '#toolkit', keywords: 'react typescript vite code tools' },
  { title: 'About', description: 'Approach and working principles', href: '#about', keywords: 'profile process approach' },
  { title: 'Contact', description: 'Send a message', href: '#contact', keywords: 'email message contact' },
];

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-70px', amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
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

function NotFound() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell min-h-screen bg-white text-slate-950">
        <Cursor />
        <header className="site-header">
          <div className="nav-wrap">
            <a href="/" className="brand" aria-label="Samarth Tiwari home"><BrandLockup /></a>
            <a href="/" className="nav-cta">Back home <ArrowUpRight size={15} /></a>
          </div>
        </header>
        <main className="not-found">
          <span className="not-found-code">404</span>
          <h1>This page isn’t here.</h1>
          <p>The link may be outdated, or the page may have moved.</p>
          <a href="/" className="button-primary">Return to homepage <ArrowRight size={16} /></a>
        </main>
      </div>
    </MotionConfig>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = !!target && (target.isContentEditable || ['INPUT', 'TEXTAREA'].includes(target.tagName));
      if (event.key === '/' && !isTyping) { event.preventDefault(); setSearchOpen(true); }
      if (event.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const filteredSearch = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return searchItems;
    return searchItems.filter((item) => (item.title + ' ' + item.description + ' ' + item.keywords).toLowerCase().includes(query));
  }, [searchQuery]);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent('Portfolio message from ' + contactName.trim());
    const body = encodeURIComponent('Name: ' + contactName.trim() + '\nEmail: ' + contactEmail.trim() + '\n\n' + contactMessage.trim());
    window.location.href = 'mailto:getsamarthtiwari@gmail.com?subject=' + subject + '&body=' + body;
    setFormStatus('Your email app should open with your message ready to send.');
  };

  if (typeof window !== 'undefined' && window.location.pathname !== '/') return <NotFound />;

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell min-h-screen overflow-x-clip bg-white text-slate-950">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Cursor />
        <ScrollProgress />

        <header className="site-header">
          <div className="nav-wrap">
            <a href="#home" className="brand" aria-label="Samarth Tiwari — Ideas into something real"><BrandLockup /></a>
            <nav className="desktop-nav" aria-label="Main navigation">
              {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            </nav>
            <div className="nav-actions">
              <button className="nav-search" type="button" onClick={() => setSearchOpen(true)} aria-label="Search this website"><Search size={17} /><span>Search</span><kbd>/</kbd></button>
              <a href="#contact" className="nav-cta">Let's connect <ArrowUpRight size={15} /></a>
              <button className="mobile-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} aria-label="Mobile navigation">
              {links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={16} /></a>)}
              <button type="button" onClick={() => { setMenuOpen(false); setSearchOpen(true); }}><Search size={16} /> Search this website</button>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Let's connect<ArrowUpRight size={16} /></a>
            </motion.nav>
          )}
        </header>

        {searchOpen && (
          <div className="search-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
            <motion.section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} onKeyDown={(event) => { if (event.key === 'Escape') setSearchOpen(false); }}>
              <div className="search-dialog-head"><div><span className="eyebrow"><span />QUICK FIND</span><h2 id="search-title">Search the site</h2></div><button type="button" className="icon-button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={19} /></button></div>
              <label className="search-input-wrap"><Search size={18} /><input autoFocus value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Try “projects” or “about”…" /></label>
              <div className="search-results" aria-live="polite">
                {filteredSearch.length ? filteredSearch.map((item) => <a key={item.href} href={item.href} onClick={() => setSearchOpen(false)}><span><strong>{item.title}</strong><small>{item.description}</small></span><ArrowUpRight size={17} /></a>) : <p className="search-empty">No matching sections. Try another keyword.</p>}
              </div>
              <div className="search-dialog-foot"><span>ESC TO CLOSE</span><span>{filteredSearch.length} RESULTS</span></div>
            </motion.section>
          </div>
        )}

        <main id="main-content">
          <section id="home" className="hero-section">
            <div className="hero-inner hero-inner-centered">
              <div className="hero-copy hero-copy-centered">
                <Reveal><p className="hero-kicker"><span className="status-dot" /> Independent builder · AI & technology</p></Reveal>
                <Reveal delay={0.06}><h1>Building thoughtful technology.<br /><em>Turning ideas into reality.</em></h1></Reveal>
                <Reveal delay={0.12}><p className="hero-intro">I’m Samarth Tiwari. I’m interested in what happens when curiosity meets careful engineering. I enjoy exploring practical AI, software and the ideas shaping technology.</p></Reveal>
                <Reveal delay={0.18}>
                  <div className="hero-actions hero-actions-centered">
                    <motion.a href="#work" className="text-link text-link-underlined" whileHover={{ x: 3 }} whileTap={{ scale: 0.98 }}>Explore selected work <ArrowDownRight size={16} /></motion.a>
                  </div>
                </Reveal>
                <Reveal delay={0.22} className="hero-logo-wrap">
                  <motion.div className="hero-logo-stage" aria-label="Samarth Tiwari personal logo" whileHover={{ y: -5, scale: 1.006 }} transition={{ type: 'spring', stiffness: 190, damping: 22 }}>
                    <div className="logo-stage-grid" aria-hidden="true" />
                    <div className="logo-stage-topline"><span>PERSONAL MARK</span></div>
                    <div className="hero-logo-lockup"><Mark large /><div className="hero-logo-wordmark"><span>INDEPENDENT BUILDER</span><strong>Samarth Tiwari<span>.</span></strong><small>Ideas into something real.</small></div></div>
                    <div className="logo-stage-footer"><span>LEARN</span><i /><span>BUILD</span><i /><span>REFINE</span></div>
                    <div className="logo-stage-accent" aria-hidden="true" />
                  </motion.div>
                  <div className="hero-proof" aria-label="Portfolio highlights"><div><strong>03</strong><span>Areas of interest</span></div></div>
                </Reveal>
                <Reveal delay={0.28}>
                  <div className="hero-social hero-social-centered">
                    <span>ELSEWHERE</span>
                    <a href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={12} /></a>
                    <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer"><Youtube size={15} /> YouTube <ArrowUpRight size={12} /></a>
                    <a href="mailto:getsamarthtiwari@gmail.com"><Mail size={15} /> Email <ArrowUpRight size={12} /></a>
                  </div>
                </Reveal>
              </div>
            </div>
            <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="hero-line" /><span>01 / 05</span></div>
          </section>

          <section id="work" className="work-section section-pad">
            <div className="section-topline">
              <SectionHeading label="Selected work" title={<>Made with care.<br /><em>Built to be useful.</em></>} description="A closer look at a real digital project, the decisions behind it and the tools used to build it." />
              <span className="section-index">01 — THE WORK</span>
            </div>
            <Reveal className="project-feature">
              <div className="project-feature-visual">
                <div className="project-feature-grid" />
                <div className="project-feature-orbit orbit-a" /><div className="project-feature-orbit orbit-b" />
                <div className="project-feature-mark"><Mark large /></div>
                <span className="project-feature-label">PERSONAL WEBSITE / 2026</span>
                <span className="project-feature-caption">DESIGN · DEVELOPMENT · INTERACTION</span>
              </div>
              <div className="project-feature-content">
                <div className="project-feature-top"><span className="project-type"><i /> LIVE WEBSITE</span><span className="project-number">01 / 01</span></div>
                <h3>Personal Portfolio</h3>
                <p>A responsive personal website designed to introduce my interests, share selected work and make it easy to get in touch. Built with a focus on clear content, considered motion and a consistent visual identity.</p>
                <div className="project-tags">{technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-actions">
                  <a className="project-link-primary" href="https://samarthtiwari.com" target="_blank" rel="noreferrer">Visit live site <ExternalLink size={15} /></a>
                  <a className="project-link-secondary" href="https://github.com/itssamarthtiwari-dot/Portfolio" target="_blank" rel="noreferrer">View source on GitHub <Github size={15} /></a>
                </div>
                <details className="case-study">
                  <summary>Explore the case study <ArrowDownRight size={16} /></summary>
                  <div className="case-study-content">
                    <div><span>THE GOAL</span><p>Create a clear, memorable place to present a personal profile and selected work.</p></div>
                    <div><span>THE APPROACH</span><p>Use a restrained blue-led visual system, responsive layouts, accessible navigation and motion that supports the content.</p></div>
                    <div><span>THE BUILD</span><p>React and TypeScript structure the interface; Vite powers the build; Framer Motion handles transitions; Tailwind CSS and custom CSS shape the presentation.</p></div>
                  </div>
                </details>
              </div>
            </Reveal>
            <div className="github-feature">
              <div className="github-feature-icon"><Github size={24} /></div>
              <div><span className="eyebrow"><span />SOURCE CODE</span><h3>Follow the code, not just the screenshots.</h3><p>Browse the public repository for this website and explore how it is put together.</p></div>
              <a href="https://github.com/itssamarthtiwari-dot/Portfolio" target="_blank" rel="noreferrer" aria-label="Open portfolio source code on GitHub">Open repository <ArrowUpRight size={16} /></a>
            </div>
          </section>

          <section id="focus" className="focus-section section-pad">
            <div className="section-topline">
              <SectionHeading label="Areas of interest" title={<>Technology, with<br /><em>a clear purpose.</em></>} description="The disciplines that shape my approach to building useful technology." />
              <span className="section-index">02 — THE FOCUS</span>
            </div>
            <div className="focus-list">
              {focus.map((item, index) => {
                const Icon = item.icon;
                return <Reveal key={item.number} delay={index * 0.06}><motion.article className="focus-row" whileHover={{ x: 7, y: -1 }} transition={{ type: 'spring', stiffness: 220, damping: 22 }}><span className="focus-number">{item.number}</span><span className="focus-icon"><Icon size={22} strokeWidth={1.6} /></span><div className="focus-text"><h3>{item.title}</h3><p>{item.copy}</p></div><ArrowUpRight className="focus-arrow" size={20} /></motion.article></Reveal>;
              })}
            </div>
          </section>

          <section id="toolkit" className="toolkit-section section-pad">
            <div className="toolkit-layout">
              <Reveal>
                <p className="eyebrow"><span />Behind the build</p>
                <h2 className="section-heading">The tools behind<br /><em>this website.</em></h2>
                <p className="section-description">A transparent look at the technologies used in this portfolio—not a claim of expertise in every tool.</p>
                <a className="text-link toolkit-link" href="https://github.com/itssamarthtiwari-dot/Portfolio" target="_blank" rel="noreferrer">Explore the source <ArrowUpRight size={16} /></a>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="toolkit-card">
                  <div className="toolkit-card-head"><span>TECH STACK</span><span>USED ON THIS SITE</span></div>
                  <div className="toolkit-list">{technologies.map((tech, index) => <div key={tech}><span className="toolkit-index">0{index + 1}</span><strong>{tech}</strong><ArrowUpRight size={15} /></div>)}</div>
                </div>
              </Reveal>
            </div>
          </section>

          <section id="about" className="about-section section-pad">
            <div className="about-layout">
              <Reveal>
                <p className="eyebrow"><span />Profile</p>
                <h2 className="section-heading">Curious by nature.<br /><em>Focused on building.</em></h2>
                <p className="about-copy">I’m interested in building technology that helps people do more. My focus is practical AI, software and the process of turning complex ideas into clear, useful products.</p>
                <p className="about-copy">My approach is grounded in curiosity, research and iteration: understand the problem, explore the possibilities, build carefully and keep improving. This portfolio shares my interests and work.</p>
                <a href="mailto:getsamarthtiwari@gmail.com" className="text-link about-link">Say hello <ArrowUpRight size={16} /></a>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="about-panel">
                  <div className="about-panel-head"><span>THE WAY I LIKE TO WORK</span><span>MY APPROACH</span></div>
                  <div className="about-step"><span>01</span><div><strong>Stay curious</strong><p>Ask better questions before reaching for an answer.</p></div></div>
                  <div className="about-step"><span>02</span><div><strong>Make it useful</strong><p>Keep the goal clear and the experience simple.</p></div></div>
                  <div className="about-step"><span>03</span><div><strong>Keep improving</strong><p>Test, learn and make each iteration more considered.</p></div></div>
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
                <p className="contact-copy">Have a question or want to say hello? Send a message using the form below.</p>
                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <div className="contact-form-row">
                    <label>Your name<input value={contactName} onChange={(event) => setContactName(event.target.value)} name="name" autoComplete="name" required placeholder="Your name" /></label>
                    <label>Your email<input value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
                  </div>
                  <label>Your message<textarea value={contactMessage} onChange={(event) => setContactMessage(event.target.value)} name="message" required rows={4} placeholder="Write your message…" /></label>
                  <div className="contact-form-bottom"><button type="submit" className="contact-submit"><Send size={15} /> Prepare email <ArrowUpRight size={15} /></button><span>Opens your email app to send. Nothing is stored on this site.</span></div>
                  {formStatus && <p className="form-status" role="status">{formStatus}</p>}
                </form>
                <a href="mailto:getsamarthtiwari@gmail.com" className="contact-direct"><Mail size={15} /> getsamarthtiwari@gmail.com</a>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <a href="#home" className="footer-brand" aria-label="Samarth Tiwari home"><BrandLockup footer /></a>
          <span className="footer-note">Exploring. Building. Improving.</span>
          <div className="footer-links">
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>
            <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={12} /></a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Samarth Tiwari</span>
          <a href="#home" className="footer-top">Back to top <ArrowUpRight size={13} /></a>
        </footer>
      </div>
    </MotionConfig>
  );
}
