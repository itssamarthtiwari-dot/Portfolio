import { useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Compass,
  Lightbulb,
  Mail,
  Menu,
  X,
  Youtube,
  Globe2,
  Code2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { CONTACT, FOCUS_AREAS } from '@/lib/data';
import BrandMark from '@/components/ui/BrandMark';

const YOUTUBE_URL = 'https://www.youtube.com/@itssamarthtiwari';

const navigation = [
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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.2em] text-[#438fc9]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#65a9d9] shadow-[0_0_0_4px_rgba(101,169,217,.12)]" />
      {children}
    </p>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border border-white/85 bg-white/85 px-5 shadow-[0_10px_35px_-24px_rgba(28,73,111,.28)] backdrop-blur-xl sm:px-7"
      >
        <a
          href="/"
          onClick={closeMenu}
          aria-label="Samarth Tiwari home"
          className="group flex items-center gap-3 rounded-xl font-display text-sm font-bold tracking-[-.04em] text-[#173b5b]"
        >
          <BrandMark tileClassName="h-10 w-10 rounded-xl" />
          <span>Samarth Tiwari<span className="text-[#438fc9]">.</span></span>
        </a>

        <div className="hidden items-center gap-2 rounded-xl border border-[#dceaf5] bg-[#f7fbff]/80 p-1 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition ${item.label === 'Contact' ? 'bg-[#244d70] text-white shadow-sm hover:bg-[#286b9f]' : 'text-[#617b91] hover:bg-white hover:text-[#286b9f]'}`}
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
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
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
    <section
      id="home"
      className="relative isolate flex min-h-[min(820px,100svh)] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-12"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_38%,rgba(173,218,248,.5),transparent_38%),linear-gradient(125deg,#fff_0%,#f5faff_45%,#e8f5ff_100%)]"
      />
      <div
        aria-hidden
        className="absolute -right-36 top-24 -z-10 h-96 w-96 rounded-full border border-[#9cc9e8]/20"
      />
      <div
        aria-hidden
        className="absolute -right-20 top-40 -z-10 h-64 w-64 rounded-full border border-[#9cc9e8]/25"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow>A personal space for ideas</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="max-w-[700px] font-display text-[clamp(3.6rem,8vw,6.9rem)] font-semibold leading-[.94] tracking-[-.085em] text-[#173b5b]">
              Hello, I’m
              <br />
              Samarth<span className="text-[#438fc9]">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-[560px] text-base leading-[1.9] text-[#587187] sm:text-lg">
              I’m curious about artificial intelligence, technology and creative
              problem-solving. I enjoy learning how things work, exploring new
              perspectives and following ideas wherever they lead.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-15px_rgba(36,77,112,.55)] transition hover:-translate-y-0.5 hover:bg-[#286b9f]"
              >
                Get to know me <ArrowUpRight size={15} />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:bg-white"
              >
                <Youtube size={16} /> YouTube <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#b7d5eb]/70 pt-5 text-[11px] font-semibold text-[#6b8499]">
              <span>Artificial intelligence</span>
              <span>Technology</span>
              <span>Creative thinking</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mx-auto w-full max-w-[430px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(145deg,rgba(255,255,255,.94),rgba(220,239,253,.94))] p-7 shadow-[0_30px_80px_-52px_rgba(34,91,137,.38)] sm:p-9">
            <div
              aria-hidden
              className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#83b8df]/30"
            />
            <div
              aria-hidden
              className="absolute -right-5 -top-9 h-44 w-44 rounded-full border border-[#83b8df]/35"
            />
            <div className="relative flex items-center justify-between border-b border-[#b9d7ec]/70 pb-5">
              <span className="text-[10px] font-bold uppercase tracking-[.18em] text-[#6686a0]">
                A curious mind
              </span>
              <Sparkles size={16} className="text-[#438fc9]" />
            </div>

            <div className="relative flex min-h-[260px] flex-col justify-center py-9">
              <div className="font-display text-[clamp(9rem,20vw,12rem)] font-semibold leading-[.78] tracking-[-.13em] text-[#397fb4]">
                S<span className="text-[#9bcbed]">.</span>
              </div>
              <p className="mt-7 max-w-[245px] text-sm leading-6 text-[#58758d]">
                Learning, questioning and finding new ways to look at the world.
              </p>
            </div>

            <div className="relative grid grid-cols-3 gap-2 border-t border-[#b9d7ec]/70 pt-5">
              {[
                { label: 'Learn', icon: BookOpen },
                { label: 'Explore', icon: Compass },
                { label: 'Imagine', icon: Lightbulb },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-1.5 text-[10px] font-semibold text-[#6686a0]">
                  <Icon size={13} className="text-[#438fc9]" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  const principles = [
    {
      number: '01',
      title: 'Stay curious',
      description: 'Ask questions and keep an open mind.',
    },
    {
      number: '02',
      title: 'Explore deeply',
      description: 'Look beyond the surface of an idea.',
    },
    {
      number: '03',
      title: 'Keep learning',
      description: 'Let new perspectives shape better thinking.',
    },
  ];

  return (
    <section id="about" className="px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-24">
        <Reveal>
          <Eyebrow>About me</Eyebrow>
          <h2 className="max-w-sm font-display text-4xl font-semibold leading-[1.08] tracking-[-.065em] text-[#173b5b] sm:text-5xl">
            Interested in how ideas become <span className="font-serif font-normal italic text-[#438fc9]">possibilities.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="max-w-2xl">
            <div className="space-y-5 text-[15px] leading-[1.9] text-[#587187]">
              <p>
                I’m Samarth Tiwari. My interests sit around artificial intelligence,
                technology, creativity and entrepreneurship.
              </p>
              <p>
                I like understanding how things work, exploring new tools and
                looking at problems from different angles. I’m especially
                interested in the space where thoughtful ideas meet practical
                possibilities.
              </p>
              <p>
                This website is a small window into the subjects I enjoy exploring
                and the questions that keep me curious.
              </p>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {principles.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-[#d9eaf6] bg-white/65 p-4"
                >
                  <span className="text-[10px] font-bold tracking-[.14em] text-[#79a9ca]">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-sm font-semibold text-[#244968]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-5 text-[#71889c]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Interests() {
  const icons = [BrainCircuit, Globe2, Lightbulb, Compass, Code2];

  return (
    <section
      id="thoughts"
      className="relative px-6 py-24 sm:px-10 sm:py-28 lg:px-12"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#edf7ff_0%,#f8fbff_55%,#e8f4fd_100%)]"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Things I’m drawn to</Eyebrow>
              <h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-[#173b5b] sm:text-5xl">
                Areas of curiosity<span className="text-[#438fc9]">.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#6b8499]">
              A few subjects I enjoy learning about and exploring.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_AREAS.map((area, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={area.title} delay={index * 0.05}>
                <article className="group h-full rounded-2xl border border-white/90 bg-white/75 p-6 shadow-[0_12px_35px_-28px_rgba(37,85,125,.22)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_45px_-30px_rgba(37,85,125,.28)]">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9] transition group-hover:bg-[#dceefb]">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold tracking-[-.03em] text-[#214968]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">
                    {area.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StudentSection() {
  const highlights = [
    {
      number: '01',
      title: 'Learning the fundamentals',
      description: 'Building a strong foundation through curiosity, questions and consistent learning.',
      icon: BookOpen,
    },
    {
      number: '02',
      title: 'Exploring what’s next',
      description: 'Discovering ideas across AI, technology, creativity and entrepreneurship.',
      icon: Compass,
    },
    {
      number: '03',
      title: 'Creating and sharing',
      description: 'Using this website and my YouTube channel as spaces to express ideas and learn by doing.',
      icon: Lightbulb,
    },
  ];

  return (
    <section id="journey" className="relative px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#edf7ff_0%,#f8fbff_55%,#e8f4fd_100%)]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Where I am right now</Eyebrow>
          <div className="grid gap-5 md:grid-cols-[.9fr_1.1fr] md:items-end">
            <h2 className="max-w-lg font-display text-4xl font-semibold leading-[1.08] tracking-[-.065em] text-[#173b5b] sm:text-5xl">
              A student with a mind full of <span className="font-serif font-normal italic text-[#438fc9]">questions.</span>
            </h2>
            <p className="max-w-xl text-sm leading-7 text-[#607a91]">
              I’m at the beginning of a long learning journey. Rather than listing
              awards or achievements that don’t tell the full story, I’d rather
              share what I’m learning, what I’m curious about and how I’m growing.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.number} delay={index * 0.06}>
                <article className="h-full rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_12px_35px_-28px_rgba(37,85,125,.22)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[.14em] text-[#79a9ca]">{item.number}</span>
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9]">
                      <Icon size={18} strokeWidth={1.7} />
                    </div>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold tracking-[-.03em] text-[#214968]">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-xs leading-6 text-[#7890a5]">
          This is a snapshot of my journey so far — there’s plenty more to learn and discover.
        </p>
      </div>
    </section>
  );
}

const CAPABILITIES = [
  {
    number: '01',
    title: 'AI & emerging technology',
    description: 'Exploring artificial intelligence, language models and how emerging tools can turn ideas into useful experiences.',
    icon: BrainCircuit,
    tag: 'Exploring',
  },
  {
    number: '02',
    title: 'Web design & digital experiences',
    description: 'Planning and shaping responsive websites, visual identities, page layouts and thoughtful user experiences.',
    icon: Globe2,
    tag: 'Building',
  },
  {
    number: '03',
    title: 'Creative problem-solving',
    description: 'Breaking ideas down, trying different approaches and looking for clear, practical ways forward.',
    icon: Lightbulb,
    tag: 'Developing',
  },
  {
    number: '04',
    title: 'Research & self-directed learning',
    description: 'Learning independently, asking questions and connecting ideas across different areas of technology.',
    icon: BookOpen,
    tag: 'Practising',
  },
  {
    number: '05',
    title: 'Product & brand thinking',
    description: 'Exploring how a concept can become a coherent digital project, from its purpose and identity to its interface.',
    icon: Compass,
    tag: 'Exploring',
  },
];

const SELECTED_WORK = [
  {
    number: '01',
    title: 'Personal portfolio',
    category: 'Website · Ongoing',
    description: 'Designed and iterated on my own digital space to bring together my interests, projects and learning journey.',
    status: 'Ongoing',
    icon: Globe2,
  },
  {
    number: '02',
    title: 'Static Apex',
    category: 'Concept · In development',
    description: 'Exploring a futuristic AI-inspired concept and developing its visual direction and identity.',
    status: 'In development',
    icon: BrainCircuit,
  },
  {
    number: '03',
    title: 'ST visual identity',
    category: 'Branding · Personal project',
    description: 'Creating a recognisable ST monogram and a consistent visual language for my online presence.',
    status: 'Created',
    icon: Sparkles,
  },
  {
    number: '04',
    title: 'YouTube presence',
    category: 'Content · Online',
    description: 'Building an online space to share and explore ideas beyond this website.',
    status: 'Online',
    icon: Youtube,
  },
];

function Capabilities() {
  return (
    <section id="capabilities" className="px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 grid gap-5 md:grid-cols-[1fr_.8fr] md:items-end">
            <div>
              <Eyebrow>What I’m building</Eyebrow>
              <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-[-.065em] text-[#173b5b] sm:text-5xl">
                Capabilities &amp; interests<span className="text-[#438fc9]">.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#607a91]">
              Skills I’m actively exploring and developing through curiosity,
              personal projects and hands-on learning.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.number} delay={index * 0.045}>
                <article className="group h-full rounded-2xl border border-[#d9eaf6] bg-white/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#a9d0ed] hover:shadow-[0_20px_45px_-32px_rgba(37,85,125,.3)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[.14em] text-[#79a9ca]">{item.number}</span>
                    <span className="rounded-full border border-[#d8eaf7] bg-[#f3f9fe] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.12em] text-[#5886a9]">{item.tag}</span>
                  </div>
                  <div className="mt-5 grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9] transition group-hover:bg-[#dceefb]">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-[-.03em] text-[#214968]">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#6a8195]">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="relative px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,#edf7ff_0%,#f8fbff_55%,#e8f4fd_100%)]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Selected work &amp; initiatives</Eyebrow>
              <h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-[#173b5b] sm:text-5xl">
                Things I’ve been working on<span className="text-[#438fc9]">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6b8499]">
              A snapshot of the projects and creative directions taking shape.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-2">
          {SELECTED_WORK.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.number} delay={index * 0.05}>
                <article className="group flex h-full flex-col rounded-2xl border border-white/90 bg-white/85 p-6 shadow-[0_12px_35px_-28px_rgba(37,85,125,.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-30px_rgba(37,85,125,.28)] sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5fd] text-[#438fc9]">
                      <Icon size={20} strokeWidth={1.7} />
                    </div>
                    <span className="rounded-full border border-[#d8eaf7] bg-[#f3f9fe] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.12em] text-[#5886a9]">{item.status}</span>
                  </div>
                  <p className="mt-6 text-[10px] font-bold uppercase tracking-[.15em] text-[#79a9ca]">{item.category}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-[-.035em] text-[#214968]">{item.title}</h3>
                  <p className="mt-2 max-w-lg text-[13px] leading-6 text-[#6a8195]">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function YouTubeSection() {
  return (
    <section id="youtube" className="px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <Eyebrow>Find me online</Eyebrow>
          <h2 className="max-w-md font-display text-4xl font-semibold leading-[1.08] tracking-[-.065em] text-[#173b5b] sm:text-5xl">
            A little more beyond this page<span className="text-[#438fc9]">.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#607a91]">
            You can also find me on YouTube. Visit my channel and explore what I
            share there.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noreferrer"
            className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#d4e8f7] bg-[linear-gradient(120deg,#e5f3ff,#f8fbff_60%,#e8f4fd)] p-7 shadow-[0_24px_65px_-48px_rgba(44,102,148,.32)] transition hover:-translate-y-1 sm:p-9"
          >
            <div
              aria-hidden
              className="absolute -right-12 -top-24 h-64 w-64 rounded-full border border-[#8bbde0]/35 transition duration-500 group-hover:scale-110"
            />
            <div className="relative flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/85 text-[#397fb4] shadow-sm">
                <Youtube size={23} />
              </div>
              <ArrowUpRight size={20} className="text-[#6d9fc4] transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <div className="relative mt-10">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#6792b2]">
                YouTube channel
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-.04em] text-[#214968]">
                @itssamarthtiwari
              </h3>
              <p className="mt-2 text-sm text-[#66839a]">
                Visit my channel <ArrowRight size={14} className="ml-1 inline" />
              </p>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 pb-8 pt-16 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(120deg,#e5f3ff,#f8fbff_60%,#e8f4fd)] p-8 shadow-[0_25px_75px_-55px_rgba(44,102,148,.32)] sm:p-12 lg:p-14">
        <Reveal>
          <div className="flex flex-col justify-between gap-9 md:flex-row md:items-end">
            <div>
              <Eyebrow>Get in touch</Eyebrow>
              <h2 className="font-display text-4xl font-semibold tracking-[-.065em] text-[#173b5b] sm:text-5xl">
                Have an idea?
                <br />
                Let’s connect<span className="text-[#438fc9]">.</span>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#607a91]">
                For a conversation, a question or an interesting idea, feel free
                to reach out.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#244d70] px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#286b9f]"
              >
                <Mail size={15} /> Email me
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#bfd8eb] bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#315d7e] transition hover:bg-white"
              >
                <Youtube size={16} /> YouTube <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-1 py-7 text-xs text-[#7890a5] sm:flex-row sm:items-center sm:justify-between">
        <a
          href="#home"
          className="font-display text-sm font-semibold text-[#315b7d]"
        >
          Samarth Tiwari<span className="text-[#438fc9]">.</span>
        </a>
        <span>© {new Date().getFullYear()} Samarth Tiwari</span>
        <a
          href={`mailto:${CONTACT.email}`}
          className="transition hover:text-[#286b9f]"
        >
          {CONTACT.email}
        </a>
      </footer>
    </section>
  );
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const isAboutPage = currentPath === '/about';
  const isThoughtsPage = currentPath === '/thoughts';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-hidden bg-[#f8fbff] font-body text-[#173b5b]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <Header />
        {isAboutPage ? (
          <main id="main-content">
            <About />
          </main>
        ) : isThoughtsPage ? (
          <main id="main-content">
            <Interests />
          </main>
        ) : (
          <main id="main-content">
            <Hero />
            <Capabilities />
            <SelectedWork />
            <YouTubeSection />
            <Contact />
          </main>
        )}
      </div>
    </MotionConfig>
  );
}
