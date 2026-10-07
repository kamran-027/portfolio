import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { featuredProjects, profile } from '../../data/projects';
import { useIntroDone, useLocalTime } from '../../lib/intro';
import Constellation from './Constellation';
import Magnetic from './Magnetic';

const ROLES = ['autonomous AI agents', 'developer tooling', 'full-stack products', 'LLM pipelines'];
const EASE = [0.22, 1, 0.36, 1] as const;

function Letters({ text, className, delay, show }: { text: string; className: string; delay: number; show: boolean }) {
  return (
    <span className={`flex overflow-hidden ${className}`} aria-hidden>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: '115%', rotate: 8 }}
          animate={show ? { y: '0%', rotate: 0 } : undefined}
          transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.05 }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const show = useIntroDone();
  const time = useLocalTime(profile.timeZone);
  const [roleIndex, setRoleIndex] = useState(0);
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);

  useEffect(() => {
    if (!show) return;
    const id = window.setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => window.clearInterval(id);
  }, [show]);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
    animate: show ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined,
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
        {/* Aurora */}
        <motion.div className="pointer-events-none absolute inset-0" style={{ y: orbY }} aria-hidden>
          <motion.div
            className="absolute -left-[15%] top-[5%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(216,181,109,0.22),transparent_60%)] blur-3xl"
            animate={{ x: [0, 60, -20, 0], y: [0, 40, 80, 0], scale: [1, 1.1, 0.95, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -right-[10%] top-[30%] h-[45vmax] w-[45vmax] rounded-full bg-[radial-gradient(circle,rgba(140,110,200,0.14),transparent_60%)] blur-3xl"
            animate={{ x: [0, -80, 20, 0], y: [0, -30, 40, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-[-20%] left-[30%] h-[40vmax] w-[40vmax] rounded-full bg-[radial-gradient(circle,rgba(200,120,90,0.10),transparent_60%)] blur-3xl"
            animate={{ x: [0, 40, -60, 0] }}
            transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        <Constellation className="absolute inset-0 h-full w-full" />

        {/* Fine grid + vignette */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(243,239,230,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(243,239,230,0.6)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#070708_100%)]" aria-hidden />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-28 pt-32 sm:px-10">
          <motion.div {...fadeUp(0.1)} className="mb-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-ivory-dim">
              {profile.role} · {profile.focus}
            </span>
          </motion.div>

          <motion.h1
            className="select-none leading-[0.86]"
            style={{ y: nameY, opacity: nameOpacity, scale: nameScale, transformOrigin: 'left center' }}
            aria-label={profile.name}
          >
            <Letters
              text="Kamran"
              show={show}
              delay={0.15}
              className="text-[clamp(4.2rem,17vw,15rem)] font-semibold tracking-tightest text-ivory"
            />
            <span className="flex items-end gap-4 sm:gap-8">
              <Letters
                text="Khan."
                show={show}
                delay={0.45}
                className="text-gold-gradient animate-shimmer pr-[0.08em] font-serif text-[clamp(4.6rem,19vw,17rem)] italic tracking-tight"
              />
              <motion.span
                className="mb-[2.2vw] hidden h-px flex-1 origin-left bg-gradient-to-r from-gold/60 to-transparent md:block"
                initial={{ scaleX: 0 }}
                animate={show ? { scaleX: 1 } : undefined}
                transition={{ duration: 1.6, ease: EASE, delay: 0.9 }}
              />
            </span>
          </motion.h1>

          <div className="mt-10 grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
            <motion.div {...fadeUp(0.75)} className="space-y-5">
              <p className="text-xl leading-snug text-ivory sm:text-2xl md:text-3xl">
                I engineer{' '}
                <span className="relative inline-flex h-[1.25em] min-w-[10ch] overflow-hidden align-bottom">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={ROLES[roleIndex]}
                      className="whitespace-nowrap font-serif italic text-gold-light"
                      initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
                      animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                      exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
                      transition={{ duration: 0.6, ease: EASE }}
                    >
                      {ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <br className="hidden sm:block" /> with obsessive craft.
              </p>
              <p className="max-w-lg text-[15px] leading-relaxed text-ivory-muted">{profile.bio}</p>
            </motion.div>

            <motion.div {...fadeUp(0.9)} className="flex flex-wrap items-center gap-3 md:justify-end">
              <Magnetic>
                <a
                  href="#work"
                  data-cursor="Explore"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gold px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-ivory transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                  <span className="relative">View work</span>
                  <span className="relative transition-transform duration-500 group-hover:translate-y-0.5">↓</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.calendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-line px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-ivory backdrop-blur transition-colors hover:border-gold/60"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-ivory/5 transition-transform duration-500 group-hover:translate-y-0" />
                  <span className="relative">Book a call</span>
                  <span className="relative transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        {/* Bottom strip */}
        <motion.div
          {...fadeUp(1.1)}
          className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 pb-8 sm:px-10"
        >
          <div className="flex gap-8 sm:gap-12">
            {[
              { value: String(featuredProjects.length).padStart(2, '0'), label: 'Shipped products' },
              { value: '01', label: 'Package on npm' },
              { value: '∞', label: 'Curiosity' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="font-serif text-3xl text-ivory sm:text-4xl">{stat.value}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-dim">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="hidden flex-col items-end gap-3 sm:flex">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory-dim">
              {profile.location} · <span className="tabular-nums text-ivory-muted">{time || '--:--:--'}</span> IST
            </span>
            <a href="#work" className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-ivory-dim" aria-label="Scroll to work">
              Scroll
              <span className="relative block h-12 w-px overflow-hidden bg-line">
                <motion.span
                  className="absolute left-0 top-0 h-1/2 w-full bg-gold"
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </span>
            </a>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
