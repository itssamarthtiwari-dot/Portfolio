import { useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CircleDashed, Loader, Youtube } from 'lucide-react';
import { CONTACT, PROJECTS, type Project } from '@/lib/data';
import BrandMark from '@/components/ui/BrandMark';
import SectionHeading from '@/components/ui/SectionHeading';
import { usePrefersReducedMotion } from '@/lib/hooks';

const CHIPS = [
  'border-slate-400/25 bg-slate-100 text-slate-700',
  'border-slate-400/25 bg-slate-100 text-slate-700',
  'border-accent-500/20 bg-ice text-ink-700',
];

function CoverArt({ i, hovered, reduced }: { i: number; hovered: boolean; reduced: boolean }) {
  const scale = hovered && !reduced ? 'scale-[1.06]' : 'scale-100';
  const common = `absolute inset-0 transition-transform duration-700 ease-out ${scale}`;

  if (i === 0) {
    return (
      <div className={`${common} bg-[linear-gradient(150deg,#303741,#08090B_68%)]`}>
        <div className="dark-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 sm:h-[320px] sm:w-[320px]">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_36%_30%,rgba(255,255,255,0.92),rgba(174,183,194,0.52)_32%,rgba(57,66,77,0.88)_62%,#08090B_78%)] shadow-[0_0_80px_rgba(174,183,194,0.28)]" />
          <div className="absolute inset-[18%] rounded-full border border-white/20" />
          <div className="absolute inset-[6%] rounded-full border border-slate-400/30" />
          <div className="absolute inset-[34%] rounded-full bg-[radial-gradient(circle_at_38%_32%,rgba(255,255,255,0.9),rgba(91,155,255,0.35)_48%,transparent_70%)] blur-[2px]" />
          <div className="orbit-slow absolute inset-[12%]">
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-200 shadow-[0_0_14px_rgba(255,255,255,0.55)]" />
            <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent-200/80 shadow-[0_0_10px_rgba(226,231,236,0.55)]" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink-950 to-transparent" />
        <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />
          <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-white/70">Local-first</span>
        </div>
        <span className="absolute bottom-3 left-5 font-serif text-[4.5rem] italic leading-none text-white/15">
          01
        </span>
      </div>
    );
  }

  if (i === 1) {
    return (
      <div className={`${common} bg-[linear-gradient(150deg,#F1F4F7,#E2E7EC_58%,#F8FAFC)]`}>
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(70,80,92,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(70,80,92,0.07) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-44 w-44 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-accent-500/20" />
            <span className="absolute inset-6 rounded-full border border-slate-400/25" />
            <span className="absolute inset-11 rounded-full border border-accent-500/30" />
            <BrandMark
              tileClassName="h-20 w-20 rounded-[1.45rem]"
              svgClassName="h-[60%] w-[60%]"
              className="shadow-[0_30px_60px_-24px_rgba(8,27,51,0.7)]"
            />
          </div>
        </div>
        <span className="absolute right-5 top-5 rounded-full border border-ink-900/10 bg-white/70 px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-ink-700 backdrop-blur-md">
          Personal brand
        </span>
        <span className="absolute bottom-3 left-5 font-serif text-[4.5rem] italic leading-none text-ink-900/15">
          02
        </span>
      </div>
    );
  }

  return (
    <div className={`${common} bg-[linear-gradient(150deg,#F8FAFC,#F1F4F7_62%,#E2E7EC)]`}>
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: 'radial-gradient(rgba(70,80,92,0.12) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="orbit-slow relative h-36 w-36">
          <div className="absolute inset-0 rounded-full border border-accent-500/25" />
          <div className="absolute inset-6 rounded-full border border-slate-400/30" />
          <div className="absolute inset-12 rounded-full border border-accent-500/40" />
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-500 shadow-[0_0_16px_rgba(125,137,150,0.55)]" />
          <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-slate-500 shadow-[0_0_16px_rgba(174,183,194,0.5)]" />
          <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-700" />
          <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-accent-400" />
        </div>
      </div>
      <span className="absolute right-5 top-5 rounded-full border border-ink-900/10 bg-white/70 px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-ink-700 backdrop-blur-md">
        Ongoing
      </span>
      <span className="absolute bottom-3 left-5 font-serif text-[4.5rem] italic leading-none text-ink-900/15">
        03
      </span>
    </div>
  );
}

function ProjectCard({ project, i }: { project: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const reduced = usePrefersReducedMotion();
  const featured = i === 0;
  const isConcept = project.status.includes('Concept') || project.status.includes('Development');

  const onMove = (e: MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `perspective(1200px) rotateY(${px * 3.2}deg) rotateX(${-py * 3.2}deg)`;
    ref.current.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
    ref.current.style.setProperty('--my', `${(py + 0.5) * 100}%`);
  };
  const onLeave = () => {
    setHovered(false);
    if (ref.current) {
      ref.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
      ref.current.style.setProperty('--mx', '50%');
      ref.current.style.setProperty('--my', '50%');
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
      className={featured ? 'min-w-0 md:col-span-2' : 'min-w-0'}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        role="group"
        aria-label={`Project: ${project.name}`}
        data-cursor-label={project.link ? 'Open project' : 'In development'}
        className="group relative h-full overflow-hidden rounded-[1.75rem] border border-ink-900/10 bg-white shadow-[0_18px_50px_-32px_rgba(20,24,29,0.16)] transition-[transform,box-shadow,border-color] duration-300 will-change-transform hover:border-accent-500/25 hover:shadow-[0_36px_90px_-40px_rgba(125,137,150,0.24)]"
      >
        <div className={featured ? 'grid md:grid-cols-[0.92fr_1.08fr]' : ''}>
          <div className={`relative overflow-hidden ${featured ? 'h-60 md:h-full md:min-h-[360px]' : 'h-48 sm:h-52'}`}>
            <CoverArt i={i} hovered={hovered} reduced={reduced} />
            <div
              aria-hidden
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(174,183,194,0.22), transparent 66%)',
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.16)_50%,transparent_65%)] transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
          </div>

          <div className="relative flex flex-col p-7 sm:p-8">
            {featured && (
              <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-slate-400/25 bg-slate-100 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-700">
                <span aria-hidden className="h-1 w-1 rounded-full bg-slate-500" />
                Flagship build
              </span>
            )}
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-[1.7rem]">
                {project.name}
              </h3>
              <span
                className={`mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                  CHIPS[i % CHIPS.length]
                }`}
              >
                {isConcept ? <CircleDashed size={12} aria-hidden /> : <Loader size={12} aria-hidden />}
                {project.status}
              </span>
            </div>

            <p className="mt-4 leading-[1.75] text-slate">{project.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink-900/[0.08] bg-ice/60 px-3 py-1 text-[11px] font-medium text-ink-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-7">
              <div className="flex items-center justify-between border-t border-ink-900/[0.08] pt-4">
                {project.link ? (
                  <a
                    href={project.link}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent-600 transition-colors hover:text-accent-700"
                  >
                    View project <ArrowUpRight size={15} aria-hidden />
                  </a>
                ) : (
                  <p className="inline-flex items-center gap-1.5 text-sm text-slate">
                    <span className="h-1 w-1 rounded-full bg-slate-500" aria-hidden />
                    Link coming soon
                  </p>
                )}
                <span className="font-serif text-lg italic text-slate">0{i + 1}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const youTube = CONTACT.links.find((link) => link.label === 'YouTube');

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative border-y border-ink-900/[0.06] bg-cloud/70"
    >
      <div className="section-pad relative mx-auto max-w-[110rem] py-24 sm:py-32 lg:py-36">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="What I'm building"
            index="02"
            title={
              <>
                IDEAS IN <span className="font-serif font-normal italic text-accent-500">motion.</span>
              </>
            }
          >
            <p>Early-stage projects and experiments — documented honestly, exactly where they are.</p>
          </SectionHeading>
          <p className="hidden max-w-[15rem] border-l border-ink-900/15 pl-5 text-xs leading-relaxed text-slate lg:block">
            Built in the open. No inflated claims — just the real state of the work.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} project={p} i={i} />
          ))}
        </div>

        {youTube && (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink-900/10 pt-6 sm:flex-row sm:items-center">
            <p className="max-w-md text-sm leading-relaxed text-slate">
              The process is documented as it happens — experiments, lessons and progress.
            </p>
            <a
              href={youTube.href}
              target="_blank"
              rel="me noopener noreferrer"
              className="focus-ring group inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-500/30 hover:text-accent-600"
            >
              <Youtube size={14} className="text-accent-500" aria-hidden />
              Follow on YouTube
              <ArrowUpRight
                size={13}
                className="text-ink-900/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-500"
                aria-hidden
              />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
