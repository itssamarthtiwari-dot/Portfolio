import { Compass, Hammer, Lightbulb } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const TRAITS = [
  { icon: Compass, label: 'Curious' },
  { icon: Lightbulb, label: 'Exploring' },
  { icon: Hammer, label: 'Building' },
];

export default function About() {
  return (
    <section id="about" aria-label="About Samarth" className="section-pad relative mx-auto max-w-[110rem] py-24 sm:py-32 lg:py-36">
      <span aria-hidden className="pointer-events-none absolute right-0 top-8 hidden select-none font-display text-[clamp(4rem,9vw,8.5rem)] font-bold leading-none text-stroke xl:block">BUILDER</span>
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading kicker="About" index="01" title={<>CURIOUS BY NATURE.<br /><span className="font-serif font-normal italic tracking-[-0.01em] text-accent-500">Builder by choice.</span></>}>
            <p className="mb-5">I'm Samarth Tiwari. I'm interested in the intersection of artificial intelligence, technology, entrepreneurship and creativity.</p>
            <p className="mb-5">I'm exploring how ideas can become real products, how AI can solve meaningful problems, and how technology can shape the future.</p>
            <p>This website is where I document what I'm learning, what I'm building, and where the journey takes me.</p>
          </SectionHeading>
          <div className="mt-9 flex flex-wrap gap-2.5">
            {TRAITS.map(({ icon: Icon, label }) => <span key={label} className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700"><Icon size={13} className="text-accent-500" aria-hidden />{label}</span>)}
          </div>
          <div className="mt-10 flex items-center gap-4"><span aria-hidden className="h-px w-12 bg-ink-900/15" /><p className="font-serif text-xl italic text-ink-700">Samarth Tiwari</p></div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#071A35,#0A3150_58%,#075B60)] p-7 text-white shadow-[0_35px_90px_-45px_rgba(8,27,51,0.6)] sm:p-10">
          <div aria-hidden className="dark-grid absolute inset-0 opacity-25" />
          <div className="relative">
            <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-teal-200/70">A simple operating principle</p>
            <p className="mt-8 max-w-md font-display text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">Stay curious.<br /><span className="font-serif font-normal italic text-teal-200">Make things real.</span></p>
            <p className="mt-7 max-w-md text-sm leading-[1.85] text-white/60">The goal isn't to look like I've already made it. It's to show the work, learn in public, and keep moving forward.</p>
            <div className="mt-12 flex items-center justify-between border-t border-white/15 pt-5">
              <span className="text-[9px] uppercase tracking-[0.24em] text-white/45">Learn · Build · Document</span>
              <span className="font-serif text-2xl italic text-teal-200/70">01</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
