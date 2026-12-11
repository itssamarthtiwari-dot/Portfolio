import { useEffect, useRef, useState, type ReactNode } from 'react';
import { MotionConfig, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Compass,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Layers3,
  Mail,
  MessageCircle,
  Monitor,
  Search,
  ShieldCheck,
  WandSparkles,
  Workflow,
  Menu,
  Sparkles,
  Youtube,
  X,
} from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';

const EMAIL = 'getsamarthtiwari@gmail.com';
const YOUTUBE_URL = 'https://www.youtube.com/@itssamarthtiwari';

const navigation = [
  { label: 'Agents', href: '/#work' },
  { label: 'Static Apex', href: '/static-apex' },
  { label: 'About', href: '/about' },
  { label: 'Thoughts', href: '/thoughts' },
  { label: 'Contact', href: '/#contact' },
];

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: 'blur(7px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={"mb-4 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.2em] " + (light ? "text-[#d7efff]" : "text-[#438fc9]")}>
      <span className="h-1.5 w-1.5 rounded-full bg-[#65a9d9]" />
      {children}
    </p>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[#438fc9]" style={{ scaleX: scrollYProgress }} />;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border border-white/85 bg-white/85 px-5 shadow-[0_10px_35px_-24px_rgba(28,73,111,.28)] backdrop-blur-xl sm:px-7"
      >
        <a
          href="/"
          onClick={() => setMenuOpen(false)}
          aria-label="Samarth Tiwari home"
          className="flex items-center gap-3 rounded-xl font-display text-sm font-bold tracking-[-.04em] text-[#173b5b]"
        >
          <BrandMark tileClassName="h-10 w-10 rounded-xl" />
          <span>Samarth Tiwari<span className="text-[#438fc9]">.</span></span>
        </a>

        <div className="hidden items-center gap-2 rounded-xl border border-[#dceaf5] bg-[#f7fbff]/80 p-1 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={item.label === 'Contact'
                ? 'rounded-lg bg-[#244d70] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#286b9f]'
                : 'rounded-lg px-4 py-2.5 text-xs font-semibold text-[#617b91] transition hover:bg-white hover:text-[#286b9f]'}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-[#d8e8f5] text-[#244d6d] md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-[#e8f0f7] px-2 py-3.5 text-sm font-medium text-[#355873] last:border-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[min(760px,100svh)] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_38%,rgba(173,218,248,.48),transparent_38%),linear-gradient(125deg,#fff_0%,#f5faff_48%,#e8f5ff_100%)]" />
      <div aria-hidden className="absolute -right-28 top-28 -z-10 h-80 w-80 rounded-full border border-[#9cc9e8]/25 hero-orbit" />
      <div aria-hidden className="pointer-events-none absolute left-[42%] top-[18%] -z-10 h-2 w-2 rounded-full bg-[#78bce8] shadow-[0_0_24px_8px_rgba(120,188,232,.28)] hero-spark" />
      <motion.div aria-hidden className="pointer-events-none absolute -right-24 top-28 -z-10 h-80 w-80 rounded-full bg-[#a9d9f7]/25 blur-3xl" animate={{ x: [0, -34, 0], y: [0, 28, 0], scale: [1, 1.12, 1] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div aria-hidden className="pointer-events-none absolute bottom-8 left-[8%] -z-10 h-40 w-40 rounded-full bg-[#d7edfc]/70 blur-3xl" animate={{ x: [0, 26, 0], y: [0, -18, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div>
          <Reveal><Eyebrow>AI builder · Software · Intelligent experiences</Eyebrow></Reveal>
          <Reveal delay={0.04}>
            <h1 className="max-w-[720px] font-display text-[clamp(3.5rem,8vw,6.8rem)] font-semibold leading-[.94] tracking-[-.085em] text-[#173b5b]">
              Ideas into
              <br />
              <span className="text-[#438fc9]">intelligent systems.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.09}>
            <p className="mt-7 max-w-[560px] text-base leading-[1.9] text-[#587187] sm:text-lg">
              I’m Samarth Tiwari. I build interfaces, software experiments and AI-assisted workflows around one idea: technology should make the next step clearer. I’m drawn to problems where useful context, thoughtful automation and careful design can turn a complicated process into something people can understand, shape and trust.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-15px_rgba(36,77,112,.55)] transition hover:-translate-y-0.5 hover:bg-[#286b9f]">
                Explore the work <ArrowRight size={15} />
              </a>
              <a href="/about" className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:bg-white">
                About Samarth <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.19}>
            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#b7d5eb]/70 pt-5 text-[11px] font-semibold text-[#6b8499]">
              <span>Applied AI</span>
              <span>Intelligent automation</span>
              <span>Product experiences</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto w-full max-w-[390px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(145deg,rgba(255,255,255,.96),rgba(220,239,253,.94))] p-7 shadow-[0_30px_80px_-52px_rgba(34,91,137,.38)] sm:p-9">
            <div aria-hidden className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-[#83b8df]/35" />
            <div className="relative flex items-center justify-between border-b border-[#b9d7ec]/70 pb-5">
              <span className="text-[10px] font-bold uppercase tracking-[.18em] text-[#6686a0]">Builder’s desk</span>
              <Sparkles size={16} className="text-[#438fc9]" />
            </div>
            <div className="relative flex min-h-[245px] flex-col justify-center py-8">
              <div aria-label="ST monogram" className="font-display text-[clamp(8rem,19vw,10rem)] font-semibold leading-[.78] tracking-[-.13em] text-[#397fb4]">
                S<span className="text-[#9bcbed]">T.</span>
              </div>
              <p className="mt-7 max-w-[245px] text-sm leading-6 text-[#58758d]">
                A useful idea is only the beginning. The details are what make it work.
              </p>
            </div>
            <div className="relative flex items-center justify-between border-t border-[#b9d7ec]/70 pt-5 text-[10px] font-semibold text-[#6686a0]">
              <span>Think</span><span>Build</span><span>Refine</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FOCUS = [
  { icon: BrainCircuit, title: 'Applied AI', description: 'Designing assistants around context, grounded responses and actions people can understand before they happen.' },
  { icon: Code2, title: 'Software & systems', description: 'Bringing interfaces, application logic and automation together into one coherent experience, from the first interaction to the final result.' },
  { icon: Compass, title: 'Product experience', description: 'Using hierarchy, interaction and purposeful motion to make complex capabilities feel natural and easy to navigate.' },
];

function FocusSection() {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Where ideas take shape</Eyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">The work behind the ideas<span className="text-[#438fc9]">.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6b8499]">Three connected lenses guide the work: capable technology, dependable systems and an experience that makes both easy to understand.</p>
          </div>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-3">
          {FOCUS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <motion.article whileHover={{ y: -9, scale: 1.018 }} whileTap={{ scale: .99 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} className="group/card relative h-full overflow-hidden rounded-2xl border border-[#d9eaf6] bg-white/80 p-6 transition-[border-color,box-shadow] duration-500 hover:border-[#9bc8e8] hover:shadow-[0_28px_65px_-34px_rgba(37,85,125,.42)]"><div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#d8efff]/0 blur-2xl transition-all duration-700 group-hover/card:bg-[#d8efff]/90" />
                  <motion.div whileHover={{ rotate: -8, scale: 1.1 }} transition={{ type: "spring", stiffness: 320, damping: 16 }} className="relative grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9]"><Icon size={20} /></motion.div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#214968]">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">{item.description}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const AGENTS = [
  { name: 'Cortex', code: 'CX-01', category: 'Messaging', status: 'Concept', description: 'A WhatsApp assistant concept that turns long, busy conversations into useful context—surfacing key decisions, unanswered messages and follow-ups worth your attention.', capabilities: ['Reply suggestions', 'Conversation summaries', 'Action extraction'], detail: 'Cortex is designed to reduce the mental overhead of staying on top of conversations. It would surface decisions and follow-ups, prepare context-aware reply drafts and make it easy to return to the original message before acting.', safety: 'No silent sending. Message access and sending would require explicit account permission and a final review.', icon: MessageCircle, accent: 'from-[#d9efff] to-[#f2f9ff]' },
  { name: 'Nova', code: 'NV-02', category: 'Desktop control', status: 'Concept', description: 'A desktop assistant concept for turning plain-language goals into visible, reviewable computer workflows—with clear checkpoints and no mystery about what happens next.', capabilities: ['App navigation', 'File discovery', 'Workflow assistance'], detail: 'Nova explores a more direct relationship with a computer: describe the result, review the proposed steps and guide the workflow as it runs. The goal is capable assistance without mysterious background activity.', safety: 'Visible action history, permission boundaries and confirmation before important changes.', icon: Monitor, accent: 'from-[#dce9ff] to-[#f4f7ff]' },
  { name: 'Atlas', code: 'AT-03', category: 'Research', status: 'Planned', description: 'A research workspace concept that turns open-ended questions into structured, source-linked briefings, helping separate strong evidence from assumptions and unanswered questions.', capabilities: ['Source discovery', 'Evidence comparison', 'Structured briefings'], detail: 'Atlas is imagined as a research workspace: collect relevant sources, compare what they say, separate evidence from interpretation and leave a trail back to the original material.', safety: 'Source-first answers with uncertainty clearly labelled; no pretending that an unverified claim is a fact.', icon: Search, accent: 'from-[#dff5f4] to-[#f4fbfb]' },
  { name: 'Orbit', code: 'OR-04', category: 'Productivity', status: 'Planned', description: 'A planning assistant concept that connects priorities, tasks and dependencies into a realistic next step, while staying flexible when the day changes.', capabilities: ['Plan tasks', 'Prepare reminders', 'Daily overview'], detail: 'Orbit would help make the day legible: group related tasks, highlight dependencies and suggest a workable order without treating a plan as fixed when priorities change.', safety: 'The user controls schedules, notifications and any changes to their calendar.', icon: CalendarDays, accent: 'from-[#e8e5ff] to-[#f8f7ff]' },
  { name: 'Sentinel', code: 'ST-05', category: 'Digital safety', status: 'Planned', description: 'A digital-safety concept that translates unfamiliar links and app permissions into plain-language explanations, so people can make informed decisions without unnecessary alarm.', capabilities: ['Link checks', 'Permission reviews', 'Safety explanations'], detail: 'Sentinel is centred on clarity rather than alarm: explain the warning signs, show why a permission matters and help someone decide what to do next—without unnecessary data collection.', safety: 'Privacy by design; no covert monitoring, credential collection or hidden tracking.', icon: ShieldCheck, accent: 'from-[#e0f3e9] to-[#f6fbf7]' },
  { name: 'Studio', code: 'SD-06', category: 'Creative tools', status: 'Planned', description: 'A creative workspace concept that takes an early idea through a sharper brief and distinct creative directions to an editable first draft.', capabilities: ['Idea development', 'Content outlines', 'Creative briefs'], detail: 'Studio would help get past the blank page: clarify the goal, explore different creative routes and prepare editable starting points that remain open to human judgement.', safety: 'Clearly identifies generated drafts and keeps final creative decisions with the user.', icon: WandSparkles, accent: 'from-[#ffe9e0] to-[#fff8f5]' },
];

function AgentCard({ agent }: { agent: (typeof AGENTS)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = agent.icon;
  return (
    <article className="agent-card-shell group flex h-full flex-col overflow-y-auto rounded-[1.8rem] border border-white/90 bg-white/95 shadow-[0_32px_100px_-48px_rgba(37,85,125,.42)]">
      <div className={'relative shrink-0 overflow-hidden bg-gradient-to-br ' + agent.accent + ' p-6 sm:p-8'}>
        <div aria-hidden className="absolute -right-10 -top-14 h-48 w-48 rounded-full border border-[#8bbce0]/35 transition-transform duration-700 group-hover:scale-110" />
        <div aria-hidden className="absolute right-7 top-7 h-24 w-24 rounded-full border border-dashed border-[#8bbce0]/45 agent-orbit" />
        <div className="relative flex items-start justify-between gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/90 bg-white/80 text-[#438fc9] shadow-sm"><Icon size={22} /></div>
          <span className="rounded-full border border-white/90 bg-white/80 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-[#5886a9]">{agent.status}</span>
        </div>
        <div className="relative mt-8 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#6694b5]">{agent.category} <span className="px-1.5 text-[#a4c5dd]">/</span> {agent.code}</p>
            <h3 className="mt-2 font-display text-4xl font-semibold tracking-[-.06em] text-[#214968]">{agent.name}<span className="text-[#438fc9]">.</span></h3>
          </div>
          <span className="mb-1 hidden text-[10px] font-semibold uppercase tracking-[.16em] text-[#7da4c2] sm:block">Focused assistant</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="max-w-2xl text-sm leading-7 text-[#58758d] sm:text-[15px]">{agent.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {agent.capabilities.map((capability) => <span key={capability} className="rounded-full border border-[#deebf5] bg-[#f2f8fd] px-3 py-1.5 text-[10px] font-semibold text-[#527b9a]">{capability}</span>)}
        </div>
        {expanded && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-5 space-y-4 overflow-hidden border-t border-[#e5eff7] pt-5">
            <div><p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#79a9ca]">The direction</p><p className="mt-2 text-xs leading-6 text-[#58758d]">{agent.detail}</p></div>
            <div><p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#79a9ca]">Trust & control</p><p className="mt-2 text-xs leading-6 text-[#58758d]">{agent.safety}</p></div>
          </motion.div>
        )}
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)} className="mt-6 inline-flex items-center gap-2 self-start text-xs font-bold text-[#397fb4] transition hover:text-[#214968]">
          {expanded ? 'Close details' : 'Explore the direction'} <ChevronDown size={14} className={'transition-transform ' + (expanded ? 'rotate-180' : '')} />
        </button>
      </div>
    </article>
  );
}

function AgentSlide({ agent, index, count, progress }: { agent: (typeof AGENTS)[number]; index: number; count: number; progress: import('framer-motion').MotionValue<number> }) {
  const position = useTransform(progress, [0, 1], [0, Math.max(count - 1, 0)]);
  const distance = useTransform(position, (value) => Math.abs(index - value));
  const scale = useTransform(distance, [0, 0.8, 1.5], [1, 0.96, 0.88]);
  const opacity = useTransform(distance, [0, 0.8, 1.5], [1, 0.92, 0.48]);
  const y = useTransform(distance, [0, 1.5], [0, 14]);
  return (
    <motion.div className="flex h-full w-[76vw] shrink-0 items-center justify-center px-3 pb-12 pt-16 sm:px-6" style={{ scale, opacity, y, transformOrigin: 'center center', willChange: 'transform, opacity' }}>
      <div className="h-[min(690px,76svh)] w-full max-w-[780px]">
        <AgentCard agent={agent} />
      </div>
    </motion.div>
  );
}

function SelectedWork() {
  const [filter, setFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const filters = ['All', 'Concept', 'Planned'];
  const visibleAgents = AGENTS.filter((agent) => filter === 'All' || agent.status === filter);
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ['start start', 'end end'] });
  // Tie the whole rail directly to native scroll progress: no spring lag or
  // per-frame React state updates. Individual cards derive their depth/fade
  // from this same motion value.
  const trackX = useTransform(scrollYProgress, (value) => `${-value * Math.max(visibleAgents.length - 1, 0) * 76}vw`);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIndex = Math.min(visibleAgents.length - 1, Math.max(0, Math.round(latest * Math.max(visibleAgents.length - 1, 0))));
    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  return (
    <section id="work" className="relative isolate overflow-clip bg-[linear-gradient(125deg,#edf7ff_0%,#f8fbff_55%,#e8f4fd_100%)] py-24">
      <div aria-hidden className="pointer-events-none absolute -right-36 top-20 h-80 w-80 rounded-full border border-[#9cc9e8]/30" />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Project explorations · 06 directions</Eyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">A system of agents. One clear purpose<span className="text-[#438fc9]">.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6b8499]">Each direction starts with a different everyday problem. The common thread is focused assistance: less searching, less repetition and more clarity—while meaningful decisions stay with the person using it.</p>
          </div>
        </Reveal>
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter agents">
            {filters.map((item) => (
              <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={'rounded-full border px-4 py-2 text-[11px] font-semibold transition-colors duration-300 ' + (filter === item ? 'border-[#244d70] bg-[#244d70] text-white shadow-md' : 'border-[#cfe2f1] bg-white/80 text-[#5d7d97] hover:border-[#8bbce0]')}>
                {item}
              </button>
            ))}
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#88a5bc]">{visibleAgents.length} of {AGENTS.length} explorations</span>
        </div>
      </div>

      <div ref={railRef} className="relative" style={{ height: `${Math.max(visibleAgents.length, 1) * 92}svh` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ touchAction: 'pan-y' }} aria-label="Scroll through project explorations">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(190,225,248,.48),transparent_58%)]" />
          <motion.div
            className="relative flex h-full"
            style={{ x: trackX, width: `${visibleAgents.length * 76}vw`, backfaceVisibility: 'hidden' }}
          >
            {visibleAgents.map((agent, index) => (
              <AgentSlide key={agent.code} agent={agent} index={index} count={visibleAgents.length} progress={scrollYProgress} />
            ))}
          </motion.div>
          <div className="absolute inset-x-6 bottom-5 z-10 mx-auto flex max-w-6xl items-center gap-4 sm:inset-x-10">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#c9dfef]">
              <motion.div className="h-full origin-left rounded-full bg-[#438fc9]" style={{ scaleX: scrollYProgress }} />
            </div>
            <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[.16em] text-[#7899b3]">{String(Math.min(activeIndex + 1, visibleAgents.length)).padStart(2, '0')} / {String(visibleAgents.length).padStart(2, '0')} <span className="ml-2 hidden sm:inline">· Keep scrolling</span></span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-6 sm:px-10 lg:px-12">
        <Reveal delay={0.1}>
          <article className="flex flex-col gap-6 rounded-[1.6rem] border border-[#d6e9f7] bg-white/85 p-7 shadow-[0_20px_70px_-50px_rgba(37,85,125,.35)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#eaf5fd] text-[#438fc9]"><BrainCircuit size={22} /></div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#79a9ca]">Independent exploration · Early concept</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-.04em] text-[#214968]">Static Apex</h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-[#6a8195]">An independent experiment in visual identity and intelligent interaction. Its direction is intentionally kept under wraps.</p>
              </div>
            </div>
            <a href="/static-apex" className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#244d70] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#286b9f] sm:self-center">View concept <ArrowRight size={14} /></a>
          </article>
        </Reveal>
        <p className="mt-5 max-w-3xl text-[11px] leading-6 text-[#7890a5]">Cortex, Nova, Atlas, Orbit, Sentinel and Studio are concepts at different stages—not a claim that six live products are available. Their descriptions outline intended direction; integrations and capabilities will be identified clearly as they become real.</p>
      </div>
    </section>
  );
}

function AgentFlow() {
  const stages = [
    { icon: MessageCircle, title: 'You give a goal', text: 'Describe the outcome and what must stay in your control.' },
    { icon: Workflow, title: 'The right agent plans', text: 'The assistant turns the request into a clear, reviewable plan.' },
    { icon: CheckCircle2, title: 'You review actions', text: 'You can inspect the steps before consequential actions happen.' },
    { icon: Layers3, title: 'Work gets organised', text: 'The work ends with a result and a readable account of what changed.' },
  ];
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-12"><div className="mx-auto max-w-6xl"><Reveal><Eyebrow>Human-directed automation</Eyebrow><h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">Intelligent automation with you in control<span className="text-[#438fc9]">.</span></h2><p className="mt-4 max-w-2xl text-sm leading-7 text-[#6b8499]">The best automation does more than save clicks. It makes its plan understandable, shows what is changing and leaves important decisions in human hands. The goal is not to remove people from a process; it is to give them more room to focus on the parts that matter.</p></Reveal><div className="mt-9 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stages.map((stage, index) => { const Icon = stage.icon; return <Reveal key={stage.title} delay={index * .06}><motion.article whileHover={{ y: -7, borderColor: "#a9d0ed" }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="relative h-full rounded-2xl border border-[#d9eaf6] bg-white/85 p-6 shadow-[0_16px_45px_-36px_rgba(37,85,125,.4)]"><div className="flex items-center justify-between"><span className="font-mono text-xs text-[#9abbd4]">0{index + 1}</span><Icon size={19} className="text-[#438fc9]" /></div><h3 className="mt-7 font-display text-lg font-semibold text-[#214968]">{stage.title}</h3><p className="mt-2 text-xs leading-6 text-[#6a8195]">{stage.text}</p></motion.article></Reveal>; })}</div></div></section>
  );
}

function BuildProcess() {
  const steps = [
    { number: '01', title: 'Understand', description: 'Find the friction. Understand who experiences it, when it appears and what a genuinely better outcome looks like.' },
    { number: '02', title: 'Make a first version', description: 'Make one complete path work before expanding the feature list. A focused first version reveals more than a polished collection of unfinished ideas.' },
    { number: '03', title: 'Review and refine', description: 'Test the full journey—not just the happy path. Fix confusing states, edge cases and slow moments before adding another layer.' },
  ];
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>A deliberate build process</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">How ideas become products<span className="text-[#438fc9]">.</span></h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#6b8499]">Start with a real point of friction. Build one complete, understandable path. Then test the details, learn where it breaks and add complexity only when it makes the outcome meaningfully better.</p>
        </Reveal>
        <div className="mt-9 grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.05}>
              <motion.article whileHover={{ y: -7, borderColor: "#a9d0ed" }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="h-full rounded-2xl border border-[#d9eaf6] bg-white/85 p-6 shadow-[0_16px_45px_-36px_rgba(37,85,125,.4)]">
                <span className="font-display text-sm font-semibold tracking-[.12em] text-[#8bb8d8]">{step.number}</span>
                <h3 className="mt-5 font-display text-xl font-semibold text-[#214968]">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">{step.description}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrinciplesSection() {
  const principles = [
    { number: '01', title: 'Useful over impressive', text: 'A feature matters when it solves a real problem. The goal is not to add AI everywhere; it is to make the right task easier.' },
    { number: '02', title: 'Clarity is a feature', text: 'Good interfaces explain what is happening, what needs attention and what will happen next—without making people work it out.' },
    { number: '03', title: 'Control stays visible', text: 'Automation should show its work. Important actions need understandable permissions, review points and a clear owner.' },
    { number: '04', title: 'Finish the experience', text: 'The details count: empty states, loading moments, edge cases, responsive layouts and the small transitions between them.' },
  ];
  return (
    <section className="relative isolate overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_50%,rgba(177,218,246,.24),transparent_42%)]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Principles, not shortcuts</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="max-w-xl font-display text-3xl font-semibold tracking-[-.06em] text-[#173b5b] sm:text-4xl">What makes a build worth using<span className="text-[#438fc9]">.</span></h2>
            <p className="max-w-sm text-sm leading-7 text-[#6b8499]">The strongest technology is not always the loudest. These are the checks I return to when shaping an idea into an experience.</p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {principles.map((item, index) => (
            <Reveal key={item.number} delay={index * .07}>
              <motion.article whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }} className="group relative h-full overflow-hidden rounded-2xl border border-[#d9eaf6] bg-white/80 p-6 sm:p-7">
                <div aria-hidden className="absolute -right-10 -top-12 h-36 w-36 rounded-full border border-[#b7d9f0]/55 transition-transform duration-700 group-hover:scale-125" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[.16em] text-[#8bb8d8]">{item.number}</span>
                  <span className="h-2 w-2 rounded-full bg-[#78bce8] shadow-[0_0_16px_rgba(120,188,232,.65)]" />
                </div>
                <h3 className="relative mt-8 font-display text-xl font-semibold tracking-[-.035em] text-[#214968]">{item.title}</h3>
                <p className="relative mt-3 max-w-lg text-sm leading-7 text-[#6a8195]">{item.text}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 pb-8 pt-20 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(120deg,#1c3852,#294e70_68%,#386b91)] p-8 shadow-[0_25px_75px_-45px_rgba(25,65,99,.3)] sm:p-12 lg:p-14">
        <Reveal>
          <div className="flex flex-col justify-between gap-9 md:flex-row md:items-end">
            <div>
              <Eyebrow light>Contact</Eyebrow>
              <h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-white sm:text-5xl">Let’s build<br />something meaningful<span className="text-[#b9e1ff]">.</span></h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#d0e2f0]">Have a thoughtful problem, a useful idea or a project that could benefit from a clearer digital experience? I’d be glad to hear about it.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={'mailto:' + EMAIL} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#244d70] transition hover:-translate-y-0.5 hover:bg-[#eaf5fd]"><Mail size={15} /> Email me</a>
              <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"><Youtube size={16} /> YouTube <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-7 text-xs text-[#7890a5] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
      <a href="/" className="font-display text-sm font-semibold text-[#315b7d]">Samarth Tiwari<span className="text-[#438fc9]">.</span></a>
      <span>© {new Date().getFullYear()} Samarth Tiwari</span>
      <div className="flex flex-wrap gap-4">
        <a href="https://github.com/itssamarthtiwari-dot" target="_blank" rel="noreferrer" className="transition hover:text-[#286b9f]">GitHub <ArrowUpRight className="ml-1 inline" size={12} /></a>
        <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="transition hover:text-[#286b9f]">YouTube <ArrowUpRight className="ml-1 inline" size={12} /></a>
      </div>
    </footer>
  );
}

function AboutPage() {
  return (
    <main id="main-content" className="relative min-h-screen px-6 pb-16 pt-36 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#fff_0%,#f2f9ff_55%,#e7f4ff_100%)]" />
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <Eyebrow>Profile</Eyebrow>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.075em] text-[#173b5b] sm:text-7xl">I’m Samarth.<br /><span className="text-[#438fc9]">I build at the edge of ideas and technology.</span></h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-[#587187]">I’m Samarth Tiwari. I keep returning to one question: how can technology make a complicated task feel clear? I explore it through AI, software and automation—turning rough ideas into interfaces, workflows and systems with a practical purpose. I care about the full journey: what a person asks for, what the system does and how clearly the result is understood.</p>
        </Reveal>
        <div className="mt-16 grid gap-10 border-t border-[#cfe2f1] pt-10 md:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>What matters to me</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-[-.055em] text-[#214968]">Clarity first.<br />Build with intent.</h2>
          </Reveal>
          <Reveal delay={0.07}>
            <div className="space-y-5 text-sm leading-7 text-[#607a91]">
              <p>I care about the distance between an idea and something people can genuinely use. That means questioning features that add noise, being precise about what a product can and cannot do, and treating every interaction as part of the product—not decoration around the technology.</p>
              <p>I’m especially interested in where AI meets everyday workflows: assistants that keep the right context, tools that reduce repetitive work and interfaces that make each capability understandable. A clever model or a working feature is only one part of the job; the experience around it has to make sense too.</p>
              <p>This portfolio is a working record of that process. I want it to distinguish clearly between what exists, what is being explored and what is still an idea. Honest progress is more useful than a polished claim.</p>
            </div>
          </Reveal>
        </div>
        <div className="mt-16">
          <Reveal><Eyebrow>Core disciplines</Eyebrow></Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            {FOCUS.map((item, index) => {
              const Icon = item.icon;
              return <Reveal key={item.title} delay={index * 0.05}><article className="h-full rounded-2xl border border-[#d9eaf6] bg-white/80 p-5"><Icon size={19} className="text-[#438fc9]" /><h3 className="mt-4 font-display text-base font-semibold text-[#214968]">{item.title}</h3><p className="mt-2 text-xs leading-6 text-[#6a8195]">{item.description}</p></article></Reveal>;
            })}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <a href="/#work" className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#286b9f]">Explore the agents <ArrowRight size={15} /></a>
          <a href={'mailto:' + EMAIL} className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e]">Get in touch <Mail size={14} /></a>
        </div>
      </div>
    </main>
  );
}

const NOTES = [
  {
    number: '01',
    title: 'A product should earn its complexity',
    body: 'A feature is not automatically an improvement. It adds interface weight, maintenance and another thing a user has to understand. Complexity is worth it when it removes a larger difficulty; otherwise, it is just a longer route to the same outcome.',
    takeaway: 'Before adding a feature, identify the friction it removes and how you will know it worked.',
  },
  {
    number: '02',
    title: 'Trust is part of the interface',
    body: 'Trust is built in the moments when a system is uncertain, waiting or unable to complete a task. Clear status, honest limitations and understandable recovery paths matter just as much as the ideal flow.',
    takeaway: 'Never make users guess what the system did, what it is doing or how to undo it.',
  },
  {
    number: '03',
    title: 'Intelligent automation should reduce friction, not agency',
    body: 'Automation is most useful when it takes care of repetition, not responsibility. A system can gather context, prepare options and carry out routine steps, but meaningful decisions should remain visible and appropriately controlled.',
    takeaway: 'Delegate the steps. Keep ownership of the decision.',
  },
];

function ThoughtsPage() {
  return (
    <main id="main-content" className="relative min-h-screen px-6 pb-16 pt-36 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#fff_0%,#f2f9ff_55%,#e7f4ff_100%)]" />
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <Eyebrow>Notes from the process</Eyebrow>
          <h1 className="font-display text-5xl font-semibold tracking-[-.075em] text-[#173b5b] sm:text-7xl">Thoughts &amp; <span className="text-[#438fc9]">notes.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#587187]">Short essays on the choices behind digital products: where AI adds value, where automation needs boundaries and why clarity often beats another feature. Each note is a point of view to test and refine, not a rule that fits every situation.</p>
        </Reveal>
        <div className="mt-14 space-y-4">
          {NOTES.map((note, index) => (
            <Reveal key={note.number} delay={index * 0.05}>
              <motion.article whileHover={{ y: -5, borderColor: "#a9d0ed" }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="grid gap-5 rounded-2xl border border-[#d9eaf6] bg-white/85 p-6 shadow-[0_18px_48px_-40px_rgba(37,85,125,.4)] sm:grid-cols-[70px_1fr] sm:p-8">
                <span className="font-display text-2xl font-semibold tracking-[-.05em] text-[#8bb8d8]">{note.number}</span>
                <div>
                  <h2 className="font-display text-xl font-semibold tracking-[-.035em] text-[#214968] sm:text-2xl">{note.title}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-[#6a8195]">{note.body}</p>
                  <p className="mt-5 border-l-2 border-[#78b4df] pl-4 text-xs font-semibold leading-6 text-[#426f91]">{note.takeaway}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
        <p className="mt-7 text-xs text-[#7890a5]">More notes will follow as the work raises better questions and new experience changes the answers.</p>
      </div>
    </main>
  );
}

function StaticApexPage() {
  const particles = Array.from({ length: 48 }, (_, index) => (index * 360) / 48);
  return (
    <main id="main-content" className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_46%,rgba(126,190,232,.34),transparent_40%),linear-gradient(125deg,#fff_0%,#f4faff_52%,#e7f4ff_100%)]" />
      <div aria-hidden className="absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full border border-[#a9d2ee]/30" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[.72fr_1.28fr]">
        <Reveal>
          <Eyebrow>Independent experiment</Eyebrow>
          <h1 className="font-display text-5xl font-semibold leading-[.98] tracking-[-.075em] text-[#173b5b] sm:text-7xl">Static Apex<span className="text-[#438fc9]">.</span></h1>
          <p className="mt-6 text-sm font-medium tracking-wide text-[#6b8ba5] sm:text-base">A quieter experiment. Details will follow when the direction is ready.</p>
          <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-[#83a9c7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#68b5e8] shadow-[0_0_12px_rgba(104,181,232,.8)]" />
            In progress
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative mx-auto grid aspect-square w-full max-w-[660px] place-items-center">
            <div aria-hidden className="absolute inset-[2%] rounded-full border border-[#91c4e7]/25" />
            <div aria-hidden className="absolute inset-[9%] rounded-full border border-dashed border-[#91c4e7]/35 apex-orbit" />
            <div aria-hidden className="absolute inset-[16%] rounded-full bg-[#a7d8f7]/20 blur-3xl" />
            <div className="relative grid aspect-square w-[82%] place-items-center rounded-full">
              <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                  <radialGradient id="apex-glow"><stop offset="0%" stopColor="#83c5ef" stopOpacity=".36" /><stop offset="68%" stopColor="#7bb9e8" stopOpacity=".08" /><stop offset="100%" stopColor="#7bb9e8" stopOpacity="0" /></radialGradient>
                  <linearGradient id="apex-line"><stop offset="0%" stopColor="#a8dcfa" /><stop offset="48%" stopColor="#367fb9" /><stop offset="100%" stopColor="#8ed0f5" /></linearGradient>
                </defs>
                <circle cx="200" cy="200" r="190" fill="url(#apex-glow)" />
                <path className="apex-wave apex-wave-one" d="M200 27 C248 20 284 45 326 77 C366 108 384 159 367 207 C352 258 330 294 282 330 C239 362 186 377 137 352 C88 327 43 296 31 245 C18 194 31 143 67 101 C101 61 151 34 200 27Z" fill="none" stroke="url(#apex-line)" strokeWidth="3.2" />
                <path className="apex-wave apex-wave-two" d="M200 47 C251 38 292 65 321 99 C351 134 360 174 348 217 C336 260 303 297 267 321 C225 350 183 350 143 332 C98 311 64 279 53 237 C39 190 54 153 82 119 C111 84 153 56 200 47Z" fill="none" stroke="#68afe0" strokeOpacity=".58" strokeWidth="2" />
                <path className="apex-wave apex-wave-three" d="M200 67 C246 58 282 83 309 112 C335 143 344 179 332 217 C321 254 292 285 258 306 C222 329 183 331 149 314 C110 296 81 269 70 232 C59 195 69 159 96 129 C123 99 160 74 200 67Z" fill="none" stroke="#9bd5f4" strokeOpacity=".7" strokeWidth="1.2" />
              </svg>
              <div className="apex-particles" aria-hidden="true">{particles.map((angle) => <span key={angle} style={{ transform: 'rotate(' + angle + 'deg) translateX(190px)' }} />)}</div>
              <div className="apex-particles apex-particles-inner" aria-hidden="true">{particles.slice(0, 24).map((angle, index) => <span key={angle} style={{ transform: 'rotate(' + (angle + 7) + 'deg) translateX(' + (142 + (index % 3) * 8) + 'px)' }} />)}</div>
              <div className="relative z-10 text-center">
                <span className="block font-display text-4xl font-semibold tracking-[-.075em] text-[#245f96] sm:text-5xl">Static</span>
                <span className="block font-display text-4xl font-semibold tracking-[-.075em] text-[#438fc9] sm:text-5xl">Apex</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const isAboutPage = currentPath === '/about';
  const isThoughtsPage = currentPath === '/thoughts';
  const isStaticApexPage = currentPath === '/static-apex';

  useEffect(() => {
    const page = isAboutPage
      ? { title: 'About Samarth Tiwari', description: 'Samarth Tiwari — AI builder and developer working across intelligent systems, automation and digital products.' }
      : isThoughtsPage
        ? { title: 'Thoughts & Notes — Samarth Tiwari', description: 'Perspectives on applied AI, software, automation, product design and building useful technology.' }
        : isStaticApexPage
          ? { title: 'Static Apex — A Concept in Progress', description: 'An early independent concept exploring intuitive intelligent technology.' }
          : { title: 'Samarth Tiwari — AI Builder & Developer', description: 'The portfolio of Samarth Tiwari: AI experiments, intelligent agents, software, automation and digital products.' };
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://samarthtiwari.com' + (currentPath === '/' ? '' : currentPath));
  }, [currentPath, isAboutPage, isThoughtsPage, isStaticApexPage]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#f8fbff] font-body text-[#173b5b]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <ScrollProgress />
        <Header />
        {isStaticApexPage ? <StaticApexPage /> : isAboutPage ? <AboutPage /> : isThoughtsPage ? <ThoughtsPage /> : (
          <main id="main-content">
            <Hero />
            <FocusSection />
            <SelectedWork />
            <AgentFlow />
            <BuildProcess />
            <PrinciplesSection />
            <Contact />
          </main>
        )}
        <Footer />
      </div>
    </MotionConfig>
  );
}
