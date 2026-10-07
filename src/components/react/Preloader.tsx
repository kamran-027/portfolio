import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Props {
  onComplete: () => void;
  skip: boolean;
}

const WORDS = ['Agents', 'Systems', 'Interfaces', 'Kamran Khan'];

export default function Preloader({ onComplete, skip }: Props) {
  const [visible, setVisible] = useState(true);
  const [finished, setFinished] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, '0'));
  const barScale = useTransform(count, [0, 100], [0, 1]);

  useEffect(() => {
    if (skip) {
      setVisible(false);
      onComplete();
      return;
    }

    const words = window.setInterval(() => {
      setWordIndex((i) => Math.min(i + 1, WORDS.length - 1));
    }, 420);

    const controls = animate(count, 100, {
      duration: 1.9,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        window.clearInterval(words);
        window.setTimeout(() => setVisible(false), 250);
      },
    });

    return () => {
      controls.stop();
      window.clearInterval(words);
    };
  }, [skip]);

  if (skip || finished) return null;

  return (
    <motion.div
      className="preloader fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 sm:p-10"
      initial={{ y: 0 }}
      animate={visible ? { y: 0 } : { y: '-100%' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (!visible) {
          setFinished(true);
          onComplete();
        }
      }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-ivory-dim">
        <span>Portfolio</span>
        <span>MMXXVI</span>
      </div>

      <div className="flex items-center justify-center overflow-hidden">
        <motion.span
          key={wordIndex}
          initial={{ y: '100%', opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`font-serif text-5xl italic sm:text-7xl ${
            wordIndex === WORDS.length - 1 ? 'text-gold-gradient' : 'text-ivory'
          }`}
        >
          {WORDS[wordIndex]}
        </motion.span>
      </div>

      <div className="space-y-4">
        <div className="h-px w-full overflow-hidden bg-line">
          <motion.div className="h-full origin-left bg-gold" style={{ scaleX: barScale }} />
        </div>
        <div className="flex items-end justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-ivory-dim">Loading experience</span>
          <motion.span className="font-serif text-6xl leading-none text-ivory sm:text-8xl">{rounded}</motion.span>
        </div>
      </div>

      {/* Curved trailing edge that follows the curtain up */}
      <svg className="pointer-events-none absolute left-0 top-full h-[12vh] w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 0 Q50 10 100 0 Z" fill="#070708" />
      </svg>
    </motion.div>
  );
}
