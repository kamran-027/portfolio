import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { profile, socialLinks } from '../../data/projects';
import { useLocalTime } from '../../lib/intro';
import Magnetic from './Magnetic';
import RevealText from './RevealText';

function RollLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative inline-flex h-[1.4em] overflow-hidden font-mono text-xs uppercase tracking-[0.18em] text-ivory-muted"
    >
      <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
        <span className="h-[1.4em] leading-[1.4em]">{label}</span>
        <span className="h-[1.4em] leading-[1.4em] text-gold-light">{label} ↗</span>
      </span>
    </a>
  );
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const time = useLocalTime(profile.timeZone);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const giantX = useTransform(scrollYProgress, [0, 0.85], ['-20%', '0%']);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-90, 0]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} id="contact" className="relative overflow-hidden border-t border-line pt-28 sm:pt-40">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[60vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(ellipse,rgba(216,181,109,0.16),transparent_60%)] blur-2xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
          <span className="eyebrow">( Contact )</span>

          <div className="mt-8 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <h2 className="text-[clamp(3.2rem,10vw,9.5rem)] font-semibold leading-[0.88] tracking-tightest text-ivory">
              <RevealText text="Let's build" />
              <br />
              <RevealText text="something" delay={0.1} />{' '}
              <RevealText text="remarkable." wordClassName="font-serif font-normal italic text-gold-gradient" delay={0.2} />
            </h2>

            <div className="flex flex-col items-start gap-8 lg:items-center">
              {/* Rotating seal CTA */}
              <Magnetic strength={0.4}>
                <a
                  href={profile.calendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Book"
                  className="group relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56"
                  aria-label="Schedule a 30 minute call"
                >
                  <motion.div className="absolute inset-0" style={{ rotate: ringRotate }}>
                    <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow">
                      <defs>
                        <path id="seal-circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
                      </defs>
                      <text className="fill-ivory-muted font-mono text-[11.5px] uppercase tracking-[0.42em]">
                        <textPath href="#seal-circle" textLength="512" lengthAdjust="spacing">
                          Schedule a call · 30 minutes · Cal.com ·
                        </textPath>
                      </text>
                    </svg>
                  </motion.div>
                  <span className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gold text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 sm:h-36 sm:w-36">
                    <span className="absolute inset-0 rounded-full bg-gold/40 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60" />
                    <span className="relative text-center font-serif text-2xl italic leading-tight sm:text-3xl">
                      Book
                      <br />a call
                    </span>
                  </span>
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={copyEmail}
                data-cursor={copied ? 'Copied' : 'Copy'}
                className="group relative flex items-center gap-3 rounded-full border border-line bg-ink-100/60 px-5 py-3 backdrop-blur transition-colors hover:border-gold/40"
              >
                <span className="font-mono text-sm text-ivory">{profile.email}</span>
                <span className="relative h-4 w-14 overflow-hidden font-mono text-[10px] uppercase tracking-wider text-gold">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'copied' : 'copy'}
                      className="absolute inset-0"
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                    >
                      {copied ? 'Copied ✓' : 'Copy'}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
            </div>
          </div>

          <p className="mt-14 max-w-xl text-[15px] leading-relaxed text-ivory-muted">{profile.availability}</p>

          <div className="mt-16 flex flex-col gap-8 border-t border-line py-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <RollLink href={profile.resume} label="Resume" />
              {socialLinks.map((link) => (
                <RollLink key={link.label} href={link.href} label={link.label} />
              ))}
            </div>
            <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory-dim">
              <span>
                {profile.location} · <span className="tabular-nums text-ivory-muted">{time || '--:--:--'}</span>
              </span>
              <a href="#top" className="text-ivory-muted transition-colors hover:text-gold-light">
                Top ↑
              </a>
            </div>
          </div>
        </div>

        {/* Signature wordmark */}
        <motion.div
          style={{ x: giantX }}
          className="pointer-events-none select-none whitespace-nowrap px-5 pb-4 text-[16.5vw] font-semibold leading-[0.8] tracking-tightest text-transparent [-webkit-text-stroke:1px_rgba(243,239,230,0.28)]"
          aria-hidden
        >
          Kamran <span className="font-serif font-normal italic [-webkit-text-stroke:1px_rgba(216,181,109,0.7)]">Khan</span>
        </motion.div>
        <div className="relative flex flex-col gap-2 border-t border-line bg-ink-100 px-5 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory-muted sm:flex-row sm:justify-between sm:px-10">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Designed &amp; engineered in-house</span>
        </div>
      </section>
    </MotionConfig>
  );
}
