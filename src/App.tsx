import { useState, type ReactNode } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Github,
  Lightbulb, Mail, Menu, Sparkles, X, Youtube,
} from 'lucide-react';

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'What I explore', href: '#interests' },
  { label: 'Currently', href: '#currently' },
];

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
            <a className="creator-nav-cta" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
            <button className="creator-menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          {menuOpen && (
            <motion.nav className="creator-mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} aria-label="Mobile navigation">
              {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={15} /></a>)}
              <a href="#contact" onClick={() => setMenuOpen(false)}>Get in touch<ArrowUpRight size={15} /></a>
            </motion.nav>
          )}
        </header>

        <main id="main-content">
          <section id="home" className="creator-hero">
            <div className="creator-hero-inner">
              <div className="creator-hero-copy">
                <Reveal><div className="creator-availability"><span /> Curious mind · Technology, design & ideas</div></Reveal>
                <Reveal delay={0.06}>
                  <h1>Curious by nature.<br /><em>Driven to create.</em></h1>
                </Reveal>
                <Reveal delay={0.12}>
                  <p className="creator-hero-intro">I’m Samarth Tiwari. I’m interested in how technology can make life better — from intelligent systems and software to thoughtful digital experiences. I’m here to learn, experiment and turn ambitious ideas into something useful.</p>
                </Reveal>
                <Reveal delay={0.18}>
                  <div className="creator-hero-actions">
                    <a className="creator-button-primary" href="#about">Get to know me <ArrowUpRight size={16} /></a>
                    <a className="creator-button-secondary" href="#contact">Say hello <ArrowRight size={15} /></a>
                  </div>
                </Reveal>
                <Reveal delay={0.24}>
                  <div className="creator-hero-note"><Sparkles size={16} /><span>Always learning. Always exploring what’s possible.</span></div>
                </Reveal>
              </div>

              <Reveal className="creator-portrait-wrap" delay={0.16}>
                <div className="creator-portrait-card">
                  <div className="creator-portrait-glow" />
                  <div className="creator-portrait-grid" />
                  <div className="creator-monogram" aria-label="Samarth Tiwari monogram">S<span>.</span></div>
                  <div className="creator-portrait-caption">
                    <span>IDEAS · TECHNOLOGY · CURIOSITY</span>
                    <strong>Making room for what’s next.</strong>
                  </div>
                  <span className="creator-portrait-index">ST / 2026</span>
                </div>
                <div className="creator-float-note"><span className="creator-note-dot" /> Current focus <strong>AI + building</strong></div>
              </Reveal>
            </div>
            <a className="creator-scroll" href="#about"><span>A LITTLE MORE ABOUT ME</span><ArrowDown size={14} /></a>
          </section>

          <section id="about" className="creator-section creator-about-section">
            <div className="creator-about-copy">
              <span className="creator-eyebrow">A LITTLE ABOUT ME</span>
              <h2>Interested in ideas.<br /><em>Excited by possibility.</em></h2>
              <p>I enjoy exploring technology, understanding how things work and imagining how they could work better. My interests include artificial intelligence, software, design and entrepreneurship. I believe in learning the fundamentals, staying curious and improving through practice. This website is a simple place to introduce myself and share what matters to me.</p>
              <a className="creator-button-secondary" href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={15} /></a>
            </div>
            <div className="creator-about-panel">
              <div className="creator-about-panel-head"><span>WHAT GUIDES ME</span><span>01 — 03</span></div>
              <div className="creator-about-step"><b>01</b><div><strong>Stay curious</strong><p>Ask questions, explore and keep learning.</p></div></div>
              <div className="creator-about-step"><b>02</b><div><strong>Think clearly</strong><p>Value useful ideas, thoughtful design and strong fundamentals.</p></div></div>
              <div className="creator-about-step"><b>03</b><div><strong>Keep improving</strong><p>Learn from each attempt and make the next one better.</p></div></div>
              <div className="creator-about-panel-foot">LEARN <span>→</span> EXPLORE <span>→</span> CREATE</div>
            </div>
          </section>

          <section id="interests" className="creator-section creator-interests-section">
            <div className="creator-section-heading">
              <div><span className="creator-eyebrow">WHAT I’M INTERESTED IN</span><h2>Areas that keep<br /><em>my curiosity alive.</em></h2></div>
              <p>A few broad fields I enjoy learning about. I’m always open to discovering something new.</p>
            </div>
            <div className="creator-pillar-grid">
              <Reveal>
                <article className="creator-pillar-card">
                  <div className="creator-pillar-top"><span>01</span><BrainCircuit size={21} strokeWidth={1.7} /></div>
                  <h3>Artificial intelligence</h3>
                  <p>Intelligent assistants, useful automation, privacy-conscious technology and the future of AI.</p>
                </article>
              </Reveal>
              <Reveal delay={0.07}>
                <article className="creator-pillar-card">
                  <div className="creator-pillar-top"><span>02</span><Code2 size={21} strokeWidth={1.7} /></div>
                  <h3>Software & digital design</h3>
                  <p>Web experiences, interfaces, creative technology and the craft of making things work well.</p>
                </article>
              </Reveal>
              <Reveal delay={0.14}>
                <article className="creator-pillar-card">
                  <div className="creator-pillar-top"><span>03</span><Lightbulb size={21} strokeWidth={1.7} /></div>
                  <h3>Ideas & entrepreneurship</h3>
                  <p>Product thinking, problem-solving and exploring how good ideas can become genuinely useful.</p>
                </article>
              </Reveal>
            </div>
          </section>

          <section id="currently" className="creator-section creator-current-section">
            <div className="creator-current-card">
              <div className="creator-current-icon"><Sparkles size={23} /></div>
              <div className="creator-current-copy">
                <span className="creator-eyebrow">CURRENTLY EXPLORING</span>
                <h2>Building a bigger picture.</h2>
                <p>My current focus is learning more about AI systems, software and product creation. I’m also developing STATIC APEX, a personal AI assistant concept centred on privacy, local control and practical everyday usefulness.</p>
              </div>
              <div className="creator-current-status"><span /> In progress</div>
            </div>
          </section>

          <section id="contact" className="creator-contact-section">
            <div className="creator-contact-card">
              <div className="creator-contact-orb" />
              <div className="creator-contact-content">
                <span className="creator-eyebrow creator-eyebrow-light">LET’S CONNECT</span>
                <h2>Have a question<br /><em>or an idea?</em></h2>
                <p>You can reach out about technology, ideas or simply to say hello.</p>
                <a className="creator-contact-direct" href="mailto:getsamarthiwari@gmail.com"> <Mail size={17} /> getsamarthiwari@gmail.com <ArrowUpRight size={16} /></a>
                <div className="creator-contact-socials">
                  <a href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
                  <a href="https://www.youtube.com/@itssamarthtiwari" target="_blank" rel="noreferrer"><Youtube size={17} /> YouTube <ArrowUpRight size={14} /></a>
                </div>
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
              <a href="mailto:getsamarthiwari@gmail.com" aria-label="Email"><Mail size={17} /></a>
            </div>
          </div>
          <div className="creator-footer-bottom"><span>© {new Date().getFullYear()} Samarth Tiwari</span><a href="#home">Back to top ↑</a></div>
        </footer>
      </div>
    </MotionConfig>
  );
}
