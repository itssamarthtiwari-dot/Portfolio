import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Cpu, ShieldCheck, RefreshCw, BrainCircuit, Mic2, Workflow, Laptop, LockKeyhole } from 'lucide-react';
import { motion } from 'framer-motion';
import Cursor from '@/components/ui/Cursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

const capabilities = [
  { n: '01', title: 'A capable everyday assistant', text: 'A single place to ask questions, organize tasks, work with information and support everyday workflows — with actions kept understandable and under the owner’s control.' },
  { n: '02', title: 'Context that can be reviewed', text: 'A personal memory layer designed to retain useful preferences and context over time. The owner can inspect what is kept, approve sensitive or uncertain details and decide what should be retained.' },
  { n: '03', title: 'Voice-first interaction', text: 'A hands-free voice experience is part of the vision, including an always-available listening mode. It must be designed with clear controls, visible status and local privacy safeguards.' },
  { n: '04', title: 'Relevant information, when needed', text: 'Instead of keeping a huge collection of unrelated information loaded all the time, the system should identify what a request needs and retrieve only relevant, approved material.' },
  { n: '05', title: 'A system that can grow', text: 'A modular architecture allows individual capabilities to be improved, replaced or added without rebuilding the entire assistant around one monolithic model.' },
  { n: '06', title: 'Useful device workflows', text: 'The long-term direction includes helping with permitted everyday computer workflows, files, planning and productivity — with confirmation before consequential actions.' },
];

const principles = [
  ['Privacy first', 'The core assistant is intended to remain offline. Personal information should stay on the dedicated device wherever possible.'],
  ['One-way updates', 'Outside information is collected and reviewed through a separate update gateway. Updates move inward; the core does not become an always-online service.'],
  ['Owner-controlled memory', 'Memory should be transparent and reviewable. Sensitive or uncertain information requires the owner’s approval.'],
  ['Relevant retrieval', 'The system should work out what information a task needs and fetch only that context, rather than relying on a giant permanently loaded knowledge store.'],
  ['Modular intelligence', 'Use the right components for the task. No single installed model is intended to be the only source of knowledge or the entire system’s “main brain”.'],
  ['Safe and lawful use', 'The product is intended for legitimate personal assistance and productivity, not unauthorized access, harmful activity or weapon-related use.'],
];

const stages = [
  ['01', 'Foundation', 'Finalize requirements, privacy boundaries, hardware setup and the system architecture.'],
  ['02', 'Core runtime', 'Build the local application shell, task routing, permissions and reliable offline operation.'],
  ['03', 'Memory and retrieval', 'Implement reviewable personal memory and relevant local information retrieval.'],
  ['04', 'Voice and interaction', 'Add speech input and output, clear listening controls and a polished everyday interface.'],
  ['05', 'Update gateway', 'Build the isolated update pipeline, review process and controlled transfer into the offline environment.'],
  ['06', 'Validation', 'Test reliability, security, responsiveness, recovery and real-world usefulness before expanding capabilities.'],
];

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export default function StaticApexPage() {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousDescription = description?.getAttribute('content');
    const previousCanonical = canonical?.getAttribute('href');
    document.title = 'STATIC APEX — A Private Personal AI System | Samarth Tiwari';
    description?.setAttribute('content', 'Explore STATIC APEX: a planned private personal AI system built around an offline core, owner-controlled memory and a one-way world-update gateway.');
    canonical?.setAttribute('href', 'https://samarthtiwari.com/static-apex');
    return () => {
      document.title = previousTitle;
      if (previousDescription) description?.setAttribute('content', previousDescription);
      if (previousCanonical) canonical?.setAttribute('href', previousCanonical);
    };
  }, []);

  return (
    <div className="apex-page">
      <Cursor />
      <ScrollProgress />
      <header className="apex-page-header">
        <a href="/" className="apex-page-brand"><span className="apex-page-brand-mark">SA</span><span>Samarth Tiwari</span></a>
        <a href="/#work" className="apex-back-link"><ArrowLeft size={14} /> Back to portfolio</a>
      </header>

      <main>
        <section className="apex-page-hero">
          <div className="apex-page-hero-inner">
            <motion.p className="apex-page-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><i /> FIRST PRODUCT · IN DEVELOPMENT</motion.p>
            <motion.h1 className="apex-page-title" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .06 }}>STATIC <em>APEX</em></motion.h1>
            <motion.p className="apex-page-lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>A private personal AI system designed to bring useful intelligence, personal context and everyday assistance together — with an offline core and privacy at its centre.</motion.p>
            <div className="apex-page-hero-meta"><span>LOCAL-FIRST</span><span>PRIVACY BY DESIGN</span><span>PERSONAL AI</span><span>MODULAR ARCHITECTURE</span></div>
          </div>
        </section>

        <div className="apex-page-content">
          <section className="apex-page-section">
            <Reveal>
              <p className="apex-page-eyebrow">01 / The idea</p>
              <h2 className="apex-page-h2">One personal system. Built around the way its owner works.</h2>
              <p className="apex-page-copy">STATIC APEX is the first product planned for the beginning of my company. The goal is to create a capable personal assistant that can help with information, organization, learning and everyday computer workflows without making personal data dependent on a permanent cloud connection.</p>
              <p className="apex-page-copy">The name describes the whole system: STATIC APEX. Within it, APEX stands for “adaptive intelligence and performance architecture” — the approach to coordinating the system’s capabilities and resources.</p>
            </Reveal>
          </section>

          <section className="apex-page-section">
            <Reveal>
              <p className="apex-page-eyebrow">02 / Why build it</p>
              <h2 className="apex-page-h2">Useful assistance without unnecessary complexity.</h2>
              <p className="apex-page-copy">Many assistant experiences depend on cloud services, keep broad amounts of context active or make it difficult to understand where personal information goes. STATIC APEX is being planned around a different set of priorities.</p>
            </Reveal>
            <div className="apex-page-grid">
              <article className="apex-info-card"><span className="apex-info-card-index">THE CHALLENGE / 01</span><h3>Privacy and control</h3><p>Personal context should not need to leave the device for every ordinary interaction. The owner should be able to review and manage what the system remembers.</p></article>
              <article className="apex-info-card"><span className="apex-info-card-index">THE CHALLENGE / 02</span><h3>Too much irrelevant context</h3><p>Load only the information needed for the current task, rather than treating one large static knowledge store as the answer to every request.</p></article>
              <article className="apex-info-card"><span className="apex-info-card-index">THE CHALLENGE / 03</span><h3>Disconnected capabilities</h3><p>Bring useful functions into one coherent personal system, with clear permissions and a consistent experience.</p></article>
              <article className="apex-info-card"><span className="apex-info-card-index">THE CHALLENGE / 04</span><h3>Staying current offline</h3><p>Provide a carefully controlled way to refresh selected information without turning the private core into a continuously connected service.</p></article>
            </div>
          </section>

          <section className="apex-page-section">
            <Reveal>
              <p className="apex-page-eyebrow">03 / System architecture</p>
              <h2 className="apex-page-h2">An offline core, with a separate path for updates.</h2>
              <p className="apex-page-copy">The architecture is planned as distinct parts with clear responsibilities. The diagram below is a conceptual description of the intended design, not a claim that these components are already implemented.</p>
            </Reveal>
            <div className="apex-architecture">
              <article className="apex-architecture-card"><span>01 / LOCAL DEVICE</span><Cpu size={21} color="#397DAF" /><h3>Offline core</h3><p>The main assistant runtime, task coordination and local capabilities are intended to operate on the dedicated computer without a constant internet connection.</p></article>
              <article className="apex-architecture-card"><span>02 / PERSONAL LAYER</span><ShieldCheck size={21} color="#397DAF" /><h3>Approved memory</h3><p>Personal context is stored and retrieved under owner control. Sensitive or uncertain details require approval, and memory remains reviewable.</p></article>
              <article className="apex-architecture-card"><span>03 / ISOLATED PIPELINE</span><RefreshCw size={21} color="#397DAF" /><h3>One-way update gateway</h3><p>Selected world information is gathered and reviewed separately, then transferred inward through a controlled process. The core remains offline.</p></article>
            </div>
            <div className="apex-status-note">The one-way gateway is a design requirement: it must not become a hidden two-way connection. Its exact technical implementation and security validation are part of the engineering work still to be completed.</div>
          </section>

          <section className="apex-page-section">
            <Reveal>
              <p className="apex-page-eyebrow">04 / Capabilities in scope</p>
              <h2 className="apex-page-h2">A broad assistant, assembled thoughtfully.</h2>
              <p className="apex-page-copy">These are planned capability areas. Their inclusion here describes the product direction, not features that are already available in a finished application.</p>
            </Reveal>
            <div className="apex-page-grid">
              {capabilities.map((item, i) => <article className="apex-info-card" key={item.n}><span className="apex-info-card-index">{item.n} / CAPABILITY</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
            </div>
          </section>

          <section className="apex-page-section">
            <Reveal>
              <p className="apex-page-eyebrow">05 / Design principles</p>
              <h2 className="apex-page-h2">The rules that guide every engineering decision.</h2>
            </Reveal>
            <div className="apex-principles">
              {principles.map(([title, text], i) => <article className="apex-principle" key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
            </div>
          </section>

          <section className="apex-page-section">
            <Reveal>
              <p className="apex-page-eyebrow">06 / Target hardware</p>
              <h2 className="apex-page-h2">Designed around one dedicated machine.</h2>
              <p className="apex-page-copy">The current hardware target for the full STATIC APEX build is the MSI Stealth A18 AI+ configuration below. Final performance and capability limits will be established through testing on the actual device.</p>
            </Reveal>
            <div className="apex-spec-table">
              <div className="apex-spec"><span>Device</span><strong>MSI Stealth A18 AI+ · 18-inch</strong></div>
              <div className="apex-spec"><span>Processor</span><strong>AMD Ryzen AI 9 365</strong></div>
              <div className="apex-spec"><span>Graphics</span><strong>NVIDIA GeForce RTX 5080</strong></div>
              <div className="apex-spec"><span>Memory</span><strong>32 GB DDR5</strong></div>
              <div className="apex-spec"><span>Storage</span><strong>2 TB NVMe SSD</strong></div>
              <div className="apex-spec"><span>Operating system</span><strong>Windows 11 Pro</strong></div>
            </div>
          </section>

          <section className="apex-page-section">
            <Reveal>
              <p className="apex-page-eyebrow">07 / Development roadmap</p>
              <h2 className="apex-page-h2">Build the foundation before expanding the promise.</h2>
              <p className="apex-page-copy">Development is intended to proceed in testable stages. Each layer should be reliable before the next set of capabilities is added.</p>
            </Reveal>
            <div className="apex-principles">
              {stages.map(([n, title, text]) => <article className="apex-principle" key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
            </div>
          </section>

          <section className="apex-page-section">
            <Reveal>
              <p className="apex-page-eyebrow">08 / Current status</p>
              <h2 className="apex-page-h2">A defined direction. Engineering still ahead.</h2>
              <p className="apex-page-copy">STATIC APEX is currently at the planning and architecture-definition stage. The privacy model, offline-first direction, user-approved memory concept and one-way update approach are design decisions. The complete assistant, voice experience, memory engine, update gateway and integrations still need to be built and tested.</p>
              <div className="apex-status-note">Performance goals, including a fast everyday response experience, are targets to validate — not guarantees. The project will prioritize stability, security and useful results over adding features simply to make the capability list longer.</div>
            </Reveal>
          </section>
        </div>
      </main>

      <footer className="apex-page-footer"><span>STATIC APEX · A project by Samarth Tiwari</span><a href="/#work">Back to portfolio <ArrowUpRight size={13} /></a></footer>
    </div>
  );
}
