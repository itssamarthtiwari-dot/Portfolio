import { useRef, useState } from 'react';
import * as THREE from 'three';
import { MotionConfig, motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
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
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);
  const satellites = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (root.current) {
      root.current.rotation.y += delta * 0.075;
      root.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.045;
    }
    if (ring1.current) ring1.current.rotation.z += delta * 0.32;
    if (ring2.current) ring2.current.rotation.x -= delta * 0.22;
    if (ring3.current) ring3.current.rotation.y += delta * 0.17;
    if (satellites.current) satellites.current.rotation.y -= delta * 0.42;
  });
  return (
    <group ref={root}>
      <mesh>
        <sphereGeometry args={[0.62, 96, 96]} />
        <meshPhysicalMaterial color="#0d477b" emissive="#0879bd" emissiveIntensity={1.05} metalness={0.72} roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <mesh scale={0.91}>
        <sphereGeometry args={[0.62, 64, 64]} />
        <meshBasicMaterial color="#8deaff" wireframe transparent opacity={0.2} />
      </mesh>
      <mesh scale={0.56}>
        <sphereGeometry args={[0.62, 48, 48]} />
        <meshBasicMaterial color="#b5faff" transparent opacity={0.12} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.34, 2]} />
        <meshBasicMaterial color="#8ef7ed" wireframe transparent opacity={0.62} />
      </mesh>
      <mesh ref={ring1} rotation={[Math.PI / 2.15, 0.12, 0]}>
        <torusGeometry args={[0.92, 0.012, 8, 220, Math.PI * 1.72]} />
        <meshBasicMaterial color="#8deeff" transparent opacity={0.92} />
      </mesh>
      <mesh ref={ring2} rotation={[0.42, Math.PI / 2.8, 0.7]}>
        <torusGeometry args={[1.17, 0.009, 8, 220, Math.PI * 1.38]} />
        <meshBasicMaterial color="#438fff" transparent opacity={0.88} />
      </mesh>
      <mesh ref={ring3} rotation={[1.1, 0.35, 1.25]}>
        <torusGeometry args={[1.39, 0.006, 8, 220, Math.PI * 1.55]} />
        <meshBasicMaterial color="#65e8d5" transparent opacity={0.78} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.0025, 4, 240]} />
        <meshBasicMaterial color="#5ba8db" transparent opacity={0.34} />
      </mesh>
      <group ref={satellites}>
        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const radius = i % 2 ? 1.22 : 1.48;
          return (
            <group key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius * 0.62, Math.sin(angle * 2) * 0.24]}>
              <mesh>
                <sphereGeometry args={[i % 3 === 0 ? 0.052 : 0.027, 20, 20]} />
                <meshBasicMaterial color={i % 2 ? "#a3f8f0" : "#8fcfff"} />
              </mesh>
              <pointLight color={i % 2 ? "#63e9dc" : "#5b9fff"} intensity={0.7} distance={0.55} />
            </group>
          );
        })}
      </group>
    </group>
  );
}

function ApexBrain() {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-[760px] sm:h-[550px] lg:h-[620px]">
      <div className="pointer-events-none absolute inset-[5%] rounded-full bg-[radial-gradient(circle,rgba(36,143,222,.25),rgba(28,88,157,.10)_44%,transparent_72%)] blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(86vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#64c9ef]/10 shadow-[0_0_90px_rgba(38,147,224,.10),inset_0_0_70px_rgba(38,147,224,.06)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(72vw,365px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#75d9ed]/20" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(58vw,292px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#5b9fff]/15" />
      <motion.div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(86vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: "linear" }}>
        <div className="absolute left-1/2 top-0 h-8 w-px bg-gradient-to-b from-[#9ceeff] to-transparent" />
        <div className="absolute bottom-0 left-1/2 h-5 w-px bg-gradient-to-t from-[#5de2d0] to-transparent" />
      </motion.div>
      <Canvas camera={{ position: [0, 0, 5.4], fov: 37 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.55} />
        <pointLight position={[3, 3, 4]} intensity={42} color="#a5efff" />
        <pointLight position={[-3, -2, 2]} intensity={28} color="#397cff" />
        <pointLight position={[0, 3, -3]} intensity={24} color="#52e2cf" />
        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.18}>
          <OrbitalSystem />
        </Float>
        <Sparkles count={105} scale={4.2} size={2.2} speed={0.35} opacity={0.68} color="#9ceaff" />
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3.1} maxPolarAngle={Math.PI / 1.9} rotateSpeed={0.58} />
      </Canvas>
      <div className="pointer-events-none absolute left-[8%] top-[27%] hidden text-left sm:block">
        <p className="text-[8px] font-semibold tracking-[.28em] text-[#70c9e8]">CORE SYSTEM</p>
        <p className="mt-1 font-mono text-[10px] text-[#b3d8ed]/65">APEX / 001</p>
      </div>
      <div className="pointer-events-none absolute right-[7%] top-[35%] hidden text-right sm:block">
        <p className="text-[8px] font-semibold tracking-[.28em] text-[#70c9e8]">NEURAL FIELD</p>
        <p className="mt-1 font-mono text-[10px] text-[#b3d8ed]/65">SYNCHRONIZED</p>
      </div>
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-semibold tracking-[.24em] text-[#80a9c8]">DRAG TO INTERACT · 3D SYSTEM</div>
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


          <section id="static-apex" aria-label="STATIC APEX" className="relative isolate overflow-hidden bg-[#030912] text-white">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(19,105,159,.24),transparent_55%),linear-gradient(135deg,rgba(8,27,45,.9),#030912_52%,rgba(4,18,31,.98))]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.11] [background-image:linear-gradient(rgba(105,174,211,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(105,174,211,.3)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_82%)]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#53c8e8]/60 to-transparent" />
            <div className="relative mx-auto flex min-h-[850px] max-w-[1440px] flex-col px-4 pb-16 pt-14 sm:min-h-[980px] sm:px-8 sm:pt-20 lg:px-12">
              <Reveal>
                <div className="flex items-center justify-between border-b border-[#75c9e8]/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center border border-[#66cde8]/40 bg-[#0b2638] text-[10px] font-black tracking-[-.1em] text-[#9ceeff]">SA</div>
                    <div className="text-left"><p className="text-[10px] font-bold tracking-[.28em] text-[#d8f5ff]">STATIC APEX</p><p className="mt-1 text-[8px] tracking-[.2em] text-[#6e9db6]">AUTONOMOUS INTELLIGENCE INTERFACE</p></div>
                  </div>
                  <div className="hidden items-center gap-5 font-mono text-[8px] tracking-[.16em] text-[#6e9db6] sm:flex"><span>SYS.UI / 01</span><span>BUILD 0.01</span><span className="flex items-center gap-2 text-[#83e8df]"><i className="h-1.5 w-1.5 rounded-full bg-[#69e7d9] shadow-[0_0_10px_#69e7d9]" /> ONLINE</span></div>
                </div>
              </Reveal>
              <div className="relative flex flex-1 flex-col items-center justify-center py-12 text-center">
                <Reveal>
                  <div className="mb-3 flex items-center justify-center gap-3 text-[8px] font-bold tracking-[.38em] text-[#72cde8] sm:text-[9px]"><span className="h-px w-8 bg-[#55b9dc]/60" /> SYSTEM INTERFACE <span className="h-px w-8 bg-[#55b9dc]/60" /></div>
                  <h2 className="font-display text-[clamp(3.4rem,10vw,8.4rem)] font-semibold leading-[.82] tracking-[-.095em] text-[#e9f7ff]">STATIC <span className="bg-gradient-to-r from-[#8bdcf4] via-[#5eaef0] to-[#7ce8dc] bg-clip-text text-transparent">APEX</span></h2>
                  <p className="mt-5 text-[9px] font-medium tracking-[.3em] text-[#779eb7] sm:text-[10px]">A NEW INTERFACE FOR WHAT COMES NEXT</p>
                </Reveal>
                <div className="relative mt-2 w-full">
                  <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[410px] w-[min(90vw,1050px)] -translate-x-1/2 -translate-y-1/2 items-center justify-between lg:flex">
                    <div className="w-[190px] border-l border-[#64b9dc]/25 py-4 pl-4 text-left"><p className="text-[8px] tracking-[.25em] text-[#75cde7]">01 / PROCESS</p><p className="mt-3 text-[11px] font-semibold tracking-[.12em] text-[#d3eaf5]">THINK</p><div className="mt-2 h-px w-24 bg-[#5aa9ce]/30" /><p className="mt-2 text-[8px] leading-5 tracking-[.12em] text-[#6e91a7]">ANALYSE<br/>CONNECT<br/>EVOLVE</p></div>
                    <div className="w-[190px] border-r border-[#64b9dc]/25 py-4 pr-4 text-right"><p className="text-[8px] tracking-[.25em] text-[#75cde7]">02 / OUTPUT</p><p className="mt-3 text-[11px] font-semibold tracking-[.12em] text-[#d3eaf5]">CREATE</p><div className="ml-auto mt-2 h-px w-24 bg-[#5aa9ce]/30" /><p className="mt-2 text-[8px] leading-5 tracking-[.12em] text-[#6e91a7]">DESIGN<br/>BUILD<br/>REFINE</p></div>
                  </div>
                  <ApexBrain />
                </div>
                <Reveal delay={0.14}>
                  <div className="mt-5 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-2 border border-[#62cbe4]/25 bg-[#071b2a]/70 px-4 py-2.5 shadow-[0_0_35px_rgba(43,157,201,.09)]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#75e6db] shadow-[0_0_10px_#75e6db]" /><span className="text-[9px] font-bold tracking-[.3em] text-[#a9ddec]">COMING SOON</span></div>
                    <p className="max-w-md text-[10px] leading-6 tracking-[.08em] text-[#63859b]">A personal project in development. The next chapter is taking shape.</p>
                  </div>
                </Reveal>
              </div>
              <div className="flex items-center justify-between border-t border-[#75c9e8]/15 pt-4 font-mono text-[8px] tracking-[.16em] text-[#557b92]"><span>STATIC APEX <span className="text-[#77d9e5]">/</span> INITIALIZING</span><span className="hidden sm:block">PRIVATE BUILD · PREVIEW INTERFACE</span><span>END OF TRANSMISSION</span></div>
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
