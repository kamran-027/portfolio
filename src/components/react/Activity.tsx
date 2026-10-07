import { MotionConfig, motion } from 'framer-motion';
import { profile } from '../../data/projects';
import RevealText from './RevealText';

export default function Activity() {
  const profileUrl = `https://github.com/${profile.githubHandle}`;

  return (
    <MotionConfig reducedMotion="user">
      <section id="activity" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-10">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-5">
            <span className="eyebrow">( Activity )</span>
            <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.95] tracking-tightest text-ivory">
              <RevealText text="Proof of" /> <RevealText text="work." wordClassName="font-serif font-normal italic text-gold-gradient" delay={0.1} />
            </h2>
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="GitHub"
            className="font-mono text-xs uppercase tracking-[0.16em] text-ivory-muted transition-colors hover:text-gold-light"
          >
            @{profile.githubHandle} ↗
          </a>
        </div>

        <motion.a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Open"
          initial={{ opacity: 0, y: 40, clipPath: 'inset(0 0 100% 0 round 24px)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 24px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="group relative block overflow-hidden rounded-3xl border border-line bg-ink-100/60 p-5 sm:p-8"
        >
          <div className="pointer-events-none absolute -inset-px rounded-3xl bg-[radial-gradient(ellipse_at_top,rgba(216,181,109,0.12),transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="overflow-x-auto">
            <div className="min-w-[680px]">
              {/* ghchart renders blue on white; inverting gives gold on near-black */}
              <img
                src={`https://ghchart.rshah.org/2f5ea8/${profile.githubHandle}`}
                alt={`GitHub contribution chart for ${profile.githubHandle}`}
                className="h-auto w-full opacity-80 mix-blend-screen invert transition-opacity duration-500 group-hover:opacity-100"
                loading="lazy"
              />
            </div>
          </div>
        </motion.a>
      </section>
    </MotionConfig>
  );
}
