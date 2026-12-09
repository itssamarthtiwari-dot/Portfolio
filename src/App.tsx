import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Code2, Github, Layers3,
  Mail, Menu, Search, Send, Sparkles, Trophy, X, Youtube,
} from 'lucide-react';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';
import { PROJECTS } from '@/lib/data';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Thoughts', href: '#thoughts' },
  { label: 'Contact', href: '#contact' },
];

const searchItems = [
  { title: 'Home', description: 'A short introduction', href: '#home', keywords: 'intro samarth' },
  { title: 'Projects', description: 'Selected work and experiments', href: '#projects', keywords: 'static apex development portfolio experiments' },
  { title: 'Achievements', description: 'Milestones and progress', href: '#achievements', keywords: 'milestones progress work' },
  { title: 'About', description: 'A little about me', href: '#about', keywords: 'profile background' },
  { title: 'Thoughts', description: 'Ideas I keep exploring', href: '#thoughts', keywords: 'ideas ai technology learning' },
  { title: 'Contact', description: 'Get in touch', href: '#contact', keywords: 'email message contact' },
];

const projectIcons = [BrainCircuit, Layers3, Code2];
const milestones = [
  { icon: Trophy, label: 'Personal portfolio', status: 'Live', copy: 'A home for my work, interests and progress.' },
  { icon: BrainCircuit, label: 'STATIC APEX', status: 'In development', copy: 'Designing a private, locally controlled personal AI assistant.' },
  { icon: Sparkles, label: 'Learning by building', status: 'Ongoing', copy: 'Exploring ideas, testing concepts and improving through experiments.' },
];

const thoughtTopics = [
  { number: '01', title: 'AI that feels useful', copy: 'The most interesting technology is not just impressive — it helps people do something meaningful.' },
  { number: '02', title: 'Build with intention', copy: 'A clear purpose matters more than adding features just because they look exciting.' },
  { number: '03', title: 'Learning in public', copy: 'Sharing the process means showing experiments, lessons and work that is still evolving.' },
];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px', amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ label, title, description }: { label: string; title: ReactNode; description?: string }) {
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
              <a href="#projects" className="nav-cta">Explore work <ArrowUpRight size={15} /></a>
              <button className="mobile-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} aria-label="Mobile navigation">
              {links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={16} /></a>)}
              <a href="#projects" onClick={() => setMenuOpen(false)}>Projects<ArrowUpRight size={16} /></a>
              <button type="button" onClick={() => { setMenuOpen(false); setSearchOpen(true); }}><Search size={16} /> Search this website</button>
            </motion.nav>
          )}
        </header>

        {searchOpen && (
          <div className="search-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
            <motion.section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} onKeyDown={(event) => { if (event.key === 'Escape') setSearchOpen(false); }}>
              <div className="search-dialog-head"><div><span className="eyebrow"><span />QUICK FIND</span><h2 id="search-title">Search the site</h2></div><button type="button" className="icon-button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={19} /></button></div>
              <label className="search-input-wrap"><Search size={18} /><input autoFocus value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Try “projects” or “thoughts”…" /></label>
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
                <Reveal delay={0.12}><p className="hero-intro">I’m Samarth Tiwari. I explore AI, software and ambitious ideas — then work to turn the most useful ones into real projects.</p></Reveal>
                <Reveal delay={0.18}>
                  <div className="hero-actions hero-actions-centered">
                    <motion.a href="#projects" className="button-primary" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>Explore projects <ArrowUpRight size={16} /></motion.a>
                    <motion.a href="#about" className="text-link text-link-underlined" whileHover={{ x: 3 }} whileTap={{ scale: 0.98 }}>A little about me <ArrowUpRight size={16} /></motion.a>
                  </div>
                </Reveal>
              </div>
            </div>
            <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="hero-line" /><span>01 / 03</span></div>
          </section>

          <section id="projects" className="section-pad">
            <div className="section-topline">
              <SectionHeading label="Selected work" title={<>Ideas in progress.<br /><em>Built with purpose.</em></>} description="A focused look at the projects, experiments and products I’m working towards." />
              <span className="section-index">01 — THE WORK</span>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {PROJECTS.map((project, index) => {
                const Icon = projectIcons[index % projectIcons.length];
                const content = (
                  <>
                    <div className="absolute inset-0 opacity-70" aria-hidden="true">
                      <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(53,106,230,0.18),transparent_68%)] transition-transform duration-700 group-hover:scale-125" />
                      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(53,106,230,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(53,106,230,0.08)_1px,transparent_1px)] [background-size:34px_34px]" />
                    </div>
                    <div className="relative flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200/70 bg-white/80 text-blue-700 shadow-sm"><Icon size={21} strokeWidth={1.6} /></span>
                      <span className="font-serif text-4xl italic text-slate-300">{project.index}</span>
                    </div>
                    <div className="relative mt-10">
                      <div className="mb-3 inline-flex rounded-full border border-blue-200/70 bg-blue-50/80 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-blue-800">{project.status}</div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-900">{project.name}</h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-slate">{project.description}</p>
                    </div>
                    <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-5">
                      <div className="flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-medium text-slate-700">{tag}</span>)}</div>
                      {project.link ? <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">View project <ArrowUpRight size={14} /></span> : <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">Details evolving</span>}
                    </div>
                  </>
                );
                return (
                  <Reveal key={project.name} delay={index * 0.07}>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer" className="group relative block min-h-[330px] overflow-hidden rounded-3xl border border-ink-900/10 bg-[linear-gradient(145deg,#FFFFFF,#F2F6FC)] p-7 shadow-[0_18px_50px_-38px_rgba(8,27,51,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/70 hover:shadow-[0_28px_65px_-38px_rgba(37,99,235,0.28)]">{content}</a>
                    ) : (
                      <article className="group relative min-h-[330px] overflow-hidden rounded-3xl border border-ink-900/10 bg-[linear-gradient(145deg,#FFFFFF,#F2F6FC)] p-7 shadow-[0_18px_50px_-38px_rgba(8,27,51,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/70 hover:shadow-[0_28px_65px_-38px_rgba(37,99,235,0.28)]">{content}</article>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section id="achievements" className="section-pad bg-ice">
            <div className="section-topline">
              <SectionHeading label="Progress & milestones" title={<>Small steps.<br /><em>Real momentum.</em></>} description="An honest snapshot of what’s live, what’s being built and what’s still growing." />
              <span className="section-index">02 — THE PROGRESS</span>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {milestones.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.label} delay={index * 0.06}>
                    <article className="h-full rounded-2xl border border-ink-900/10 bg-white/85 p-6 shadow-[0_14px_40px_-34px_rgba(8,27,51,0.35)]">
                      <div className="flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={19} /></span><span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-teal-700">{item.status}</span></div>
                      <h3 className="mt-7 font-display text-lg font-semibold text-ink-900">{item.label}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate">{item.copy}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section id="about" className="section-pad">
            <div className="about-layout">
              <Reveal>
                <p className="eyebrow"><span />About</p>
                <h2 className="section-heading">Curious by nature.<br /><em>Builder by choice.</em></h2>
                <p className="about-copy">I’m Samarth Tiwari. I’m interested in artificial intelligence, technology, entrepreneurship and the process of turning ideas into useful products.</p>
                <p className="about-copy">I’m still learning, experimenting and building. This portfolio is a snapshot of that journey — focused on the work, the thinking behind it and the progress made along the way.</p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="about-panel">
                  <div className="about-panel-head"><span>HOW I APPROACH THINGS</span><span>MY MINDSET</span></div>
                  <div className="about-step"><span>01</span><div><strong>Explore deeply</strong><p>Understand the fundamentals and ask better questions.</p></div></div>
                  <div className="about-step"><span>02</span><div><strong>Think independently</strong><p>Challenge assumptions and make decisions with purpose.</p></div></div>
                  <div className="about-step"><span>03</span><div><strong>Create with care</strong><p>Focus on usefulness, clarity and continuous improvement.</p></div></div>
                  <div className="about-panel-foot"><span>LEARN → BUILD → REFINE</span><ArrowUpRight size={17} /></div>
                </div>
              </Reveal>
            </div>
          </section>

          <section id="thoughts" className="section-pad bg-ice">
            <div className="section-topline">
              <SectionHeading label="Thoughts" title={<>A few ideas<br /><em>worth exploring.</em></>} description="Themes that keep shaping how I think about technology, products and the process of learning." />
              <span className="section-index">03 — THE THINKING</span>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {thoughtTopics.map((item, index) => (
                <Reveal key={item.number} delay={index * 0.06}>
                  <article className="h-full border-t border-ink-900/15 py-6">
                    <span className="font-serif text-xl italic text-blue-600">{item.number}</span>
                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink-900">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate">{item.copy}</p>
                  </article>
                </Reveal>
              ))}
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
          <span className="footer-note">Curiosity. Thoughtful work. Continuous growth.</span>
          <div className="footer-links">
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href="#projects">Projects</a>
            <a href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer"><Github size={12} /> GitHub <ArrowUpRight size={12} /></a>
            <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer"><Youtube size={12} /> YouTube <ArrowUpRight size={12} /></a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Samarth Tiwari</span>
          <a href="#home" className="footer-top">Back to top <ArrowUpRight size={13} /></a>
        </footer>
      </div>
    </MotionConfig>
  );
}
