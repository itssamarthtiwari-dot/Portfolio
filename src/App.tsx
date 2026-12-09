import { useRef, useState } from 'react';
import * as THREE from 'three';
import { MotionConfig, motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Sparkles } from '@react-three/drei';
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






function OrbitalSystem() {
  const root = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Group>(null);
  const filament = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (root.current) {
      root.current.rotation.y += delta * 0.11;
      root.current.rotation.x = Math.sin(t * 0.22) * 0.12;
      root.current.position.y = Math.sin(t * 0.55) * 0.045;
    }
    if (halo.current) {
      halo.current.rotation.z -= delta * 0.09;
      halo.current.rotation.x = Math.sin(t * 0.17) * 0.12;
    }
    if (filament.current) filament.current.rotation.y -= delta * 0.24;
    if (shell.current) {
      const pulse = 1 + Math.sin(t * 1.25) * 0.018;
      shell.current.scale.setScalar(pulse);
    }
  });
  return (
    <group ref={root}>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.83, 5]} />
        <MeshDistortMaterial color="#0b8cc3" emissive="#0875a9" emissiveIntensity={0.8} roughness={0.18} metalness={0.28} distort={0.42} speed={1.7} radius={1} transparent opacity={0.88} />
      </mesh>
      <mesh scale={0.78}>
        <icosahedronGeometry args={[0.83, 4]} />
        <meshBasicMaterial color="#b9fbff" wireframe transparent opacity={0.12} />
      </mesh>
      <mesh scale={0.52}>
        <sphereGeometry args={[0.83, 64, 64]} />
        <meshBasicMaterial color="#8af5e8" transparent opacity={0.12} />
      </mesh>
      <mesh ref={filament}>
        <torusKnotGeometry args={[1.02, 0.009, 240, 8, 2, 5]} />
        <meshBasicMaterial color="#9ceeff" transparent opacity={0.72} />
      </mesh>
      <group ref={halo}>
        <mesh rotation={[Math.PI / 2.5, 0.15, 0.2]}>
          <torusGeometry args={[1.32, 0.014, 8, 240, Math.PI * 1.62]} />
          <meshBasicMaterial color="#5ee8d7" transparent opacity={0.82} />
        </mesh>
        <mesh rotation={[0.25, Math.PI / 2.4, 0.8]}>
          <torusGeometry args={[1.52, 0.008, 8, 240, Math.PI * 1.72]} />
          <meshBasicMaterial color="#64aaff" transparent opacity={0.68} />
        </mesh>
        <mesh rotation={[1.1, 0.4, 1.3]}>
          <torusGeometry args={[1.72, 0.004, 6, 240, Math.PI * 1.45]} />
          <meshBasicMaterial color="#a0eaff" transparent opacity={0.42} />
        </mesh>
      </group>
      <mesh rotation={[0.4, 0.2, 0.8]}>
        <torusGeometry args={[0.94, 0.003, 4, 220]} />
        <meshBasicMaterial color="#b7fff5" transparent opacity={0.35} />
      </mesh>
      <pointLight position={[0, 0, 0]} color="#45e5dc" intensity={2.2} distance={3.8} />
    </group>
  );
}

function ApexBrain() {
  return (
    <div className="relative mx-auto h-[440px] w-full max-w-[900px] sm:h-[570px] lg:h-[660px]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(92vw,600px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(28,151,205,.26),rgba(26,103,161,.13)_38%,rgba(26,103,161,.04)_58%,transparent_72%)] blur-2xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(86vw,540px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#74e3ec]/10 shadow-[0_0_120px_rgba(53,181,222,.12),inset_0_0_90px_rgba(42,171,208,.08)]" />
      <motion.div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(80vw,500px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#73d9ec]/10" animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }} />
      <Canvas camera={{ position: [0, 0, 5.1], fov: 34 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.35} />
        <pointLight position={[3, 2, 4]} intensity={48} color="#a6f5ff" />
        <pointLight position={[-3, -2, 2]} intensity={36} color="#347eff" />
        <pointLight position={[0, 3, -2]} intensity={34} color="#50ead7" />
        <Float speed={1.05} rotationIntensity={0.12} floatIntensity={0.16}>
          <OrbitalSystem />
        </Float>
        <Sparkles count={125} scale={5.2} size={2.1} speed={0.28} opacity={0.55} color="#9deaff" />
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 1.85} rotateSpeed={0.48} />
      </Canvas>
      <div className="pointer-events-none absolute left-[4%] top-[28%] hidden sm:block">
        <p className="text-[8px] font-semibold tracking-[.3em] text-[#8be6ee]/80">AWARENESS</p>
        <div className="mt-2 h-px w-16 bg-gradient-to-r from-[#69d9e9]/60 to-transparent" />
      </div>
      <div className="pointer-events-none absolute right-[3%] top-[62%] hidden text-right sm:block">
        <p className="text-[8px] font-semibold tracking-[.3em] text-[#8be6ee]/80">INTELLIGENCE</p>
        <div className="ml-auto mt-2 h-px w-16 bg-gradient-to-l from-[#69d9e9]/60 to-transparent" />
      </div>
      <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-medium tracking-[.28em] text-[#8cb9cb]/65">MOVE THROUGH THE FIELD · DRAG TO EXPLORE</div>
    </div>
  );
}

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


          <section id="static-apex" aria-label="STATIC APEX" className="relative isolate min-h-screen overflow-hidden bg-[#020812] text-white">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(17,102,151,.22),transparent_48%),radial-gradient(ellipse_at_50%_100%,rgba(12,67,101,.2),transparent_55%),linear-gradient(180deg,#030b16_0%,#020812_60%,#030b13_100%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-[.12] [background-image:radial-gradient(rgba(142,215,235,.65)_0.6px,transparent_0.8px)] [background-size:30px_30px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
            <div className="pointer-events-none absolute left-1/2 top-[38%] h-[1px] w-[90vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#67cce7]/20 to-transparent" />
            <div className="relative mx-auto flex min-h-screen max-w-[1500px] flex-col px-5 pb-8 pt-8 sm:px-10 sm:pt-10 lg:px-16">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#7de5ec]/30 bg-[#0a2639]/50 shadow-[0_0_28px_rgba(73,201,219,.12)]">
                    <span className="h-2 w-2 rounded-full bg-[#9df8ef] shadow-[0_0_14px_#6de8df]" />
                  </div>
                  <div><p className="text-[10px] font-semibold tracking-[.28em] text-[#e2f7ff]">STATIC APEX</p><p className="mt-1 text-[8px] tracking-[.2em] text-[#6795aa]">PERSONAL INTELLIGENCE</p></div>
                </div>
                <p className="hidden text-[8px] tracking-[.25em] text-[#62869b] sm:block">AN EXPERIMENT IN WHAT'S POSSIBLE</p>
                <span className="flex items-center gap-2 text-[8px] tracking-[.2em] text-[#81dcd9]"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7ce9d8]" /> IN DEVELOPMENT</span>
              </div>
              <div className="flex flex-1 flex-col items-center justify-center pt-8 text-center">
                <Reveal>
                  <p className="mb-5 text-[8px] font-semibold tracking-[.42em] text-[#80dbe8] sm:text-[9px]">A DIFFERENT KIND OF INTELLIGENCE</p>
                  <h2 className="font-display text-[clamp(3.1rem,9vw,7.8rem)] font-semibold leading-[.86] tracking-[-.09em] text-[#edfaff]">STATIC <span className="bg-gradient-to-r from-[#a1e9fa] via-[#6fb8f5] to-[#7de9d9] bg-clip-text text-transparent">APEX</span></h2>
                  <p className="mx-auto mt-5 max-w-lg text-[11px] leading-6 text-[#8ba9ba] sm:text-[13px]">An evolving vision for a more personal kind of technology.</p>
                </Reveal>
                <div className="relative mt-2 w-full">
                  <ApexBrain />
                </div>
                <Reveal delay={0.12}>
                  <div className="mt-1 flex flex-col items-center gap-3">
                    <p className="text-[10px] font-semibold tracking-[.38em] text-[#c4f4f4]">COMING SOON</p>
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#6de2e1]/70 to-transparent" />
                    <p className="text-[8px] tracking-[.2em] text-[#587e91]">THE NEXT CHAPTER IS TAKING SHAPE</p>
                  </div>
                </Reveal>
              </div>
              <div className="flex items-center justify-between pt-5 text-[8px] tracking-[.18em] text-[#54788d]"><span>STATIC APEX <span className="text-[#72dcd9]">/</span> 001</span><span className="hidden sm:block">DESIGNED TO EVOLVE</span><span>BLUE × TEAL</span></div>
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
