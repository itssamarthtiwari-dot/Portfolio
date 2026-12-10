import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Github,
  Layers3, Mail, Menu, Sparkles, X, Youtube, Compass, Lightbulb,
} from 'lucide-react';

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Content', href: '#content' },
  { label: 'Journey', href: '#journey' },
];

const pillars = [
  {
    number: '01',
    icon: BrainCircuit,
    title: 'AI & intelligent systems',
    description: 'Exploring practical AI, private-by-design tools and systems that make technology more useful.',
    href: '#projects',
    link: 'Explore the work',
  },
  {
    number: '02',
    icon: Code2,
    title: 'Web & digital experiences',
    description: 'Turning ideas into clear, responsive digital products with thoughtful design and engineering.',
    href: '#projects',
    link: 'See selected projects',
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Ideas & experiments',
    description: 'Learning by testing concepts, documenting progress and refining what could become something bigger.',
    href: '#content',
    link: 'Read what I’m exploring',
  },
];

const contentItems = [
  {
    title: 'STATIC APEX',
    category: 'AI & systems',
    type: 'Flagship concept',
    description: 'A private, locally controlled personal AI assistant — planned around useful intelligence, user control and an offline-first core.',
    status: 'In development',
    href: '',
    tags: ['AI', 'Local-first', 'Systems'],
  },
  {
    title: 'Personal portfolio',
    category: 'Web & design',
    type: 'Live website',
    description: 'This evolving home for selected work, current interests and the ideas behind what I build.',
    status: 'Live',
    href: 'https://samarthtiwari.com',
    tags: ['React', 'Design', 'Web'],
  },
  {
    title: 'Experiments & build notes',
    category: 'Experiments',
    type: 'Ongoing collection',
    description: 'A growing collection of explorations across emerging tools, product ideas and the process of learning through making.',
    status: 'Ongoing',
    href: 'https://www.youtube.com/@itssamarthtiwari',
    tags: ['Learning', 'Ideas', 'Technology'],
  },
];

const filters = ['All', 'AI & systems', 'Web & design', 'Experiments'];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Brand() {
  return (
    <a href="#home" className="creator-brand" aria-label="Samarth Tiwari home">
      <span className="creator-brand-mark">S<span>.</span></span>
      <span>Samarth Tiwari</span>
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState('');

  const visibleItems = useMemo(
    () => activeFilter === 'All' ? contentItems : contentItems.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent('Portfolio message from ' + name.trim());
    const body = encodeURIComponent('Name: ' + name.trim() + '\\nEmail: ' + email.trim() + '\\n\\n' + message.trim());
    window.location.href = 'mailto:getsamarthtiwari@gmail.com?subject=' + subject + '&body=' + body;
    setFormStatus('Your email app should open with the message ready to send.');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="creator-site">
        <a className="creator-skip" href="#main-content">Skip to content</a>
        <header className="creator-header">
          <div className="creator-nav">
            <Brand />
            <nav className="creator-nav-links" aria-label="Main navigation">
              {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            </nav>
            <a className="creator-nav-cta" href="#contact">Let’s connect <ArrowUpRight size={15} /></a>
            <button className="creator-menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          {menuOpen && (
            <motion.nav className="creator-mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} aria-label="Mobile navigation">
              {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={15} /></a>)}
              <a href="#contact" onClick={() => setMenuOpen(false)}>Let’s connect<ArrowUpRight size={15} /></a>
            </motion.nav>
          )}
        </header>

        <main id="main-content">
          <section id="home" className="creator-hero">
            <div className="creator-hero-inner">
              <div className="creator-hero-copy">
                <Reveal><div className="creator-availability"><span /> Independent builder · AI, software & ideas</div></Reveal>
                <Reveal delay={0.06}>
                  <h1>Curious about what’s next.<br /><em>Focused on building what’s useful.</em></h1>
                </Reveal>
                <Reveal delay={0.12}>
                  <p className="creator-hero-intro">I’m Samarth Tiwari. I explore technology, design and ambitious ideas — then turn the most promising ones into thoughtful projects.</p>
                </Reveal>
                <Reveal delay={0.18}>
                  <div className="creator-hero-actions">
                    <a className="creator-button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
                    <a className="creator-button-secondary" href="#about">A little about me <ArrowRight size={15} /></a>
                  </div>
                </Reveal>
                <Reveal delay={0.24}>
                  <div className="creator-metrics" aria-label="Current focus">
                    <div><strong>01</strong><span>Flagship AI concept</span></div>
                    <div><strong>03</strong><span>Core creative pillars</span></div>
                    <div><strong>Always</strong><span>Learning by building</span></div>
                  </div>
                </Reveal>
              </div>

              <Reveal className="creator-portrait-wrap" delay={0.16}>
                <div className="creator-portrait-card">
                  <div className="creator-portrait-glow" />
                  <div className="creator-portrait-grid" />
                  <div className="creator-monogram" aria-label="Samarth Tiwari monogram">S<span>.</span></div>
                  <div className="creator-portrait-caption">
                    <span>INDEPENDENT BUILDER</span>
                    <strong>Ideas into something real.</strong>
                  </div>
                  <span className="creator-portrait-index">ST / 2026</span>
                </div>
                <div className="creator-float-note"><span className="creator-note-dot" /> Currently exploring <strong>AI + product building</strong></div>
              </Reveal>
            </div>
            <a className="creator-scroll" href="#recognition"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          </section>

          <section id="recognition" className="creator-proof">
            <span className="creator-proof-label">AREAS I’M EXPLORING</span>
            <div className="creator-proof-items">
              <span><BrainCircuit size={16} /> Artificial intelligence</span>
              <span><Code2 size={16} /> Software & web</span>
              <span><Layers3 size={16} /> Digital products</span>
              <span><Sparkles size={16} /> Creative experiments</span>
            </div>
          </section>

          <section id="pillars" className="creator-section creator-pillars-section">
            <div className="creator-section-heading">
              <div>
                <span className="creator-eyebrow">WHAT I’M ABOUT</span>
                <h2>Three things that<br /><em>keep me building.</em></h2>
              </div>
              <p>My interests meet at the intersection of technology, useful products and curiosity.</p>
            </div>
            <div className="creator-pillar-grid">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.number} delay={index * 0.07}>
                    <article className="creator-pillar-card">
                      <div className="creator-pillar-top"><span>{pillar.number}</span><Icon size={21} strokeWidth={1.7} /></div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.description}</p>
                      <a href={pillar.href}>{pillar.link}<ArrowUpRight size={15} /></a>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section id="projects" className="creator-section creator-work-section">
            <div className="creator-section-heading">
              <div>
                <span className="creator-eyebrow">SELECTED WORK & RESOURCES</span>
                <h2>Ideas, made<br /><em>tangible.</em></h2>
              </div>
              <p>A look at what’s live, what’s in development and what I’m exploring next.</p>
            </div>
            <div id="content" className="creator-filter-row" role="group" aria-label="Filter featured work">
              {filters.map((filter) => (
                <button key={filter} type="button" className={activeFilter === filter ? 'creator-filter active' : 'creator-filter'} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>
              ))}
            </div>
            <div className="creator-work-grid" aria-live="polite">
              {visibleItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06}>
                  <article className="creator-work-card">
                    <div className="creator-work-art">
                      <div className="creator-work-art-grid" />
                      <span className="creator-work-type">{item.type}</span>
                      <div className="creator-work-symbol">{item.title === 'STATIC APEX' ? <BrainCircuit size={46} strokeWidth={1.2} /> : item.title === 'Personal portfolio' ? <Layers3 size={46} strokeWidth={1.2} /> : <Compass size={46} strokeWidth={1.2} />}</div>
                      <span className="creator-work-status"><i />{item.status}</span>
                    </div>
                    <div className="creator-work-body">
                      <div className="creator-work-category">{item.category}</div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <div className="creator-work-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                      {item.href ? <a className="creator-work-link" href={item.href} target="_blank" rel="noreferrer">Explore <ArrowUpRight size={15} /></a> : <span className="creator-work-coming">Taking shape <span>↗</span></span>}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="about" className="creator-section creator-about-section">
            <div className="creator-about-copy">
              <span className="creator-eyebrow">A LITTLE ABOUT ME</span>
              <h2>Learning out loud.<br /><em>Building with intent.</em></h2>
              <p>I’m Samarth Tiwari, a curious builder interested in artificial intelligence, software, entrepreneurship and the future of digital products. I enjoy understanding how things work, exploring new tools and shaping ideas into projects with a clear purpose. I’m at the beginning of a long learning journey, and I see every experiment as a chance to improve. This site is where I share that process and the work that comes from it.</p>
              <a className="creator-button-secondary" href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={15} /></a>
            </div>
            <div className="creator-about-panel">
              <div className="creator-about-panel-head"><span>MY APPROACH</span><span>01 — 03</span></div>
              <div className="creator-about-step"><b>01</b><div><strong>Stay curious</strong><p>Ask better questions and learn the fundamentals.</p></div></div>
              <div className="creator-about-step"><b>02</b><div><strong>Build deliberately</strong><p>Choose clarity and usefulness over noise.</p></div></div>
              <div className="creator-about-step"><b>03</b><div><strong>Keep improving</strong><p>Test, learn, refine and share the progress.</p></div></div>
              <div className="creator-about-panel-foot">LEARN <span>→</span> BUILD <span>→</span> REFINE</div>
            </div>
          </section>


          <section id="skills" className="creator-section creator-skills-section">
            <div className="creator-section-heading"><div><span className="creator-eyebrow">TOOLS, TECHNOLOGY & CURIOSITY</span><h2>What I’m learning<br /><em>and exploring.</em></h2></div><p>A snapshot of the fields I’m actively exploring — a learning journey, not a claim of expertise in every area.</p></div>
            <div className="creator-skills-grid">
              <article className="creator-skill-card"><BrainCircuit size={22}/><h3>AI & intelligent systems</h3><p>Artificial intelligence, personal assistants, privacy-first architecture and useful automation.</p><span>Exploring</span></article>
              <article className="creator-skill-card"><Code2 size={22}/><h3>Software & web</h3><p>Web development, interactive interfaces, responsive design and product engineering.</p><span>Building</span></article>
              <article className="creator-skill-card"><Lightbulb size={22}/><h3>Creative & product thinking</h3><p>Turning early ideas into clear concepts, experiments and practical digital experiences.</p><span>Developing</span></article>
            </div>
          </section>
          <section id="journey" className="creator-section creator-journey-section">
            <div className="creator-section-heading"><div><span className="creator-eyebrow">THE JOURNEY</span><h2>Progress over<br /><em>pretence.</em></h2></div><p>No inflated résumé or invented milestones — just the direction, projects and habits shaping the work.</p></div>
            <div className="creator-journey-grid">
              <article><span>01 / FOUNDATION</span><h3>Stay curious</h3><p>Build understanding through questions, fundamentals and consistent learning.</p></article>
              <article><span>02 / EXPERIMENTS</span><h3>Learn by making</h3><p>Explore ideas through small prototypes, web experiences and creative tests.</p></article>
              <article><span>03 / CURRENT FOCUS</span><h3>Build with purpose</h3><p>Develop STATIC APEX and keep improving this portfolio as a home for the work.</p></article>
            </div>
            <div className="creator-now-card"><div><span className="creator-eyebrow">NOW / 2026</span><h3>Currently building and exploring</h3><p>STATIC APEX · Personal web experiences · AI and product experiments</p></div><a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer">Follow the build notes <ArrowUpRight size={15}/></a></div>
          </section>
          <section id="content-library" className="creator-section creator-library-section">
            <div className="creator-section-heading"><div><span className="creator-eyebrow">NOTES & RESOURCES</span><h2>Ideas worth<br /><em>sharing.</em></h2></div><p>Follow along for experiments, useful discoveries and the process behind building.</p></div>
            <div className="creator-library-card"><div className="creator-library-icon"><Youtube size={24}/></div><div><span className="creator-eyebrow">VIDEO & BUILD NOTES</span><h3>Experiments, learning and technology</h3><p>Updates and explorations are shared through my YouTube channel as they take shape.</p></div><a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer">Visit channel <ArrowUpRight size={15}/></a></div>
          </section>

          <section id="contact" className="creator-contact-section">
            <div className="creator-contact-card">
              <div className="creator-contact-orb" />
              <div className="creator-contact-content">
                <span className="creator-eyebrow creator-eyebrow-light">HAVE SOMETHING IN MIND?</span>
                <h2>Let’s start<br /><em>a conversation.</em></h2>
                <p>Questions, ideas or a thoughtful collaboration — I’d be glad to hear from you.</p>
                <form className="creator-contact-form" onSubmit={handleSubmit}>
                  <div className="creator-contact-fields">
                    <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} name="name" autoComplete="name" required placeholder="Name" /></label>
                    <label>Your email<input value={email} onChange={(event) => setEmail(event.target.value)} name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
                  </div>
                  <label>Your message<textarea value={message} onChange={(event) => setMessage(event.target.value)} name="message" required rows={3} placeholder="What would you like to talk about?" /></label>
                  <div className="creator-contact-submit-row"><button type="submit">Prepare email <ArrowUpRight size={15} /></button><span>Your email app will open. Nothing is stored here.</span></div>
                  {formStatus && <p className="creator-form-status" role="status">{formStatus}</p>}
                </form>
                <a className="creator-email-link" href="mailto:getsamarthtiwari@gmail.com"><Mail size={15} /> getsamarthtiwari@gmail.com</a>
              </div>
            </div>
          </section>
        </main>

        <footer className="creator-footer">
          <div className="creator-footer-top">
            <Brand />
            <p>Curiosity first. Thoughtful work always.</p>
            <div className="creator-socials">
              <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={17} /></a>
              <a href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
              <a href="mailto:getsamarthtiwari@gmail.com" aria-label="Email"><Mail size={17} /></a>
            </div>
          </div>
          <div className="creator-footer-bottom"><span>© {new Date().getFullYear()} Samarth Tiwari</span><a href="#home">Back to top ↑</a></div>
        </footer>
      </div>
    </MotionConfig>
  );
}
