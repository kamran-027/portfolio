import { MotionConfig, motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

const STATEMENT =
  'I build autonomous agents, developer tooling, and full-stack products — engineered with clean architecture, deterministic pipelines, and an unreasonable obsession with low latency.';
const HIGHLIGHT = new Set(['autonomous', 'agents,', 'deterministic', 'low', 'latency.']);

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  const highlight = HIGHLIGHT.has(word);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`mr-[0.25em] inline-block ${highlight ? 'font-serif italic text-gold-light' : ''}`}
    >
      {word}
    </motion.span>
  );
}

/** Scroll-scrubbed statement: words light up as the reader moves through it. */
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = STATEMENT.split(' ');

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative mx-auto max-w-6xl px-5 py-32 sm:px-10 sm:py-44">
        <div className="mb-10 flex items-center gap-4">
          <span className="eyebrow">( About )</span>
          <span className="hairline flex-1" />
        </div>
        <p ref={ref} className="text-[clamp(1.9rem,4.6vw,4rem)] font-medium leading-[1.12] tracking-tight text-ivory">
          {words.map((word, i) => (
            <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
      </section>
    </MotionConfig>
  );
}
