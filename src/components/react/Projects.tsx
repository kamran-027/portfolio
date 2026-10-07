import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useRef, type ComponentType } from 'react';
import { featuredProjects, inProgressProject, type Project } from '../../data/projects';
import Magnetic from './Magnetic';
import RevealText from './RevealText';
import ClockVisual from './visuals/ClockVisual';
import DocumentVisual from './visuals/DocumentVisual';
import PulseVisual from './visuals/PulseVisual';
import RadarVisual from './visuals/RadarVisual';
import TerminalVisual from './visuals/TerminalVisual';

const VISUALS: Record<string, ComponentType> = {
  'dossier-ai': RadarVisual,
  'probe-ai': TerminalVisual,
  opendraft: DocumentVisual,
  cooked: ClockVisual,
};

const STATUS_STYLE: Record<Project['status'], string> = {
  Live: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
  npm: 'border-rose-400/25 bg-rose-400/10 text-rose-300',
  WIP: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
};

function StatusPill({ status }: { status: Project['status'] }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${STATUS_STYLE[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status === 'npm' ? 'on npm' : status.toLowerCase()}
    </span>
  );
}

interface CardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ProjectCard({ project, index, total, progress }: CardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const Visual = VISUALS[project.slug];

  // Cards behind the active one recede as later cards stack on top
  const targetScale = 1 - (total - index - 1) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - index - 1) * 0.18]);

  // Pointer-driven tilt and spotlight
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const rotateX = useSpring(useTransform(my, [0, 100], [3, -3]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 100], [-3, 3]), { stiffness: 150, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(216,181,109,0.13), transparent 45%)`;
  const borderGlow = useMotionTemplate`radial-gradient(400px circle at ${mx}% ${my}%, rgba(241,217,163,0.55), transparent 40%)`;

  return (
    <div className="sticky flex items-start justify-center" style={{ top: `calc(10vh + ${index * 26}px)` }}>
      <motion.article
        ref={cardRef}
        style={{ scale, rotateX, rotateY, transformPerspective: 1400 }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || !cardRef.current) return;
          const rect = cardRef.current.getBoundingClientRect();
          mx.set(((e.clientX - rect.left) / rect.width) * 100);
          my.set(((e.clientY - rect.top) / rect.height) * 100);
        }}
        onPointerLeave={() => {
          mx.set(50);
          my.set(50);
        }}
        className="group relative w-full origin-top overflow-hidden rounded-[28px] border border-line bg-ink-100 p-px"
      >
        {/* Animated border glow */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: borderGlow }}
        />
        <div className="relative grid min-h-[min(78vh,640px)] overflow-hidden rounded-[27px] bg-gradient-to-br from-ink-100 via-ink-50 to-ink md:grid-cols-[1.05fr_1fr]">
          <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
          <motion.div className="pointer-events-none absolute inset-0 z-20 bg-ink" style={{ opacity: dim }} />

          {/* Copy */}
          <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:p-10">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-ivory-dim">
                  <span className="text-gold">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
                </span>
                <StatusPill status={project.status} />
              </div>
              <div className="space-y-2">
                <p className="eyebrow !text-gold/80">{project.category}</p>
                <h3 className="text-5xl font-semibold tracking-tightest text-ivory sm:text-7xl">
                  {project.title}
                </h3>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-ivory-muted">{project.tagline}</p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-ivory/[0.03] px-3 py-1 font-mono text-[11px] text-ivory-muted transition-colors group-hover:border-gold/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <Magnetic strength={0.25}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor={project.status === 'npm' ? 'npm' : 'Visit'}
                      className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ivory px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink"
                    >
                      <span className="absolute inset-0 translate-y-full bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0" />
                      <span className="relative">{project.status === 'npm' ? 'View package' : 'Live site'}</span>
                      <span className="relative transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5">↗</span>
                    </a>
                  </Magnetic>
                )}
                <Magnetic strength={0.25}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Code"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-muted transition-colors hover:border-ivory/40 hover:text-ivory"
                  >
                    Source ↗
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative z-10 h-56 border-t border-line sm:h-72 md:h-auto md:border-l md:border-t-0">
            <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(243,239,230,0.18)_1px,transparent_1px)] [background-size:18px_18px]" />
            <div className="absolute inset-0 p-6 sm:p-10">{Visual && <Visual />}</div>
            <span className="pointer-events-none absolute bottom-3 right-5 select-none font-serif text-[7rem] italic leading-none text-ivory/[0.04] sm:text-[10rem]">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function LabCard({ project }: { project: Project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[28px] border border-amber-400/15 bg-gradient-to-r from-amber-500/[0.06] via-ink-100 to-ink-100"
    >
      <div className="grid gap-6 p-6 sm:p-10 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="eyebrow !text-amber-300/80">In the lab</span>
            <StatusPill status={project.status} />
          </div>
          <h3 className="text-4xl font-semibold tracking-tightest text-ivory sm:text-5xl">
            {project.title}
            <span className="ml-3 font-serif text-2xl font-normal italic text-ivory-dim sm:text-3xl">{project.category}</span>
          </h3>
          <p className="max-w-lg text-[15px] leading-relaxed text-ivory-muted">{project.tagline}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ivory-muted">
                {tech}
              </span>
            ))}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Code"
              className="ml-2 font-mono text-[11px] uppercase tracking-[0.16em] text-amber-300/80 underline-offset-4 hover:underline"
            >
              Follow the build ↗
            </a>
          </div>
        </div>
        <div className="h-28 sm:h-36">
          <PulseVisual />
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });
  const total = featuredProjects.length;

  return (
    <MotionConfig reducedMotion="user">
      <section id="work" className="relative mx-auto max-w-7xl px-4 pb-24 pt-24 sm:px-10 sm:pt-32">
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <span className="eyebrow">( Selected work )</span>
            </div>
            <h2 className="text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-tightest text-ivory">
              <RevealText text="Things I've" />
              <br />
              <RevealText text="shipped." wordClassName="font-serif font-normal italic text-gold-gradient" delay={0.15} />
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ivory-muted">
            Agents that reason, tools that developers install, and products people actually use — each one designed,
            engineered, and deployed end to end.
          </p>
        </div>

        <div ref={stackRef} className="relative space-y-[12vh]">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} total={total} progress={scrollYProgress} />
          ))}
        </div>

        <div className="mt-[14vh]">
          <LabCard project={inProgressProject} />
        </div>
      </section>
    </MotionConfig>
  );
}
