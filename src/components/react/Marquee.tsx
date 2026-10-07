import {
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useRef } from 'react';
import { technicalArsenal } from '../../data/projects';

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/** Infinite row whose speed and direction respond to scroll velocity. */
function VelocityRow({ items, baseVelocity, serif }: { items: string[]; baseVelocity: number; serif: boolean }) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 1.5], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], [4, -4]);
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = (
    <span className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span
            className={
              serif
                ? 'px-6 font-serif text-5xl italic text-ivory sm:px-10 sm:text-7xl'
                : 'px-6 text-5xl font-semibold tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(243,239,230,0.35)] sm:px-10 sm:text-7xl'
            }
          >
            {item}
          </span>
          <span className="text-2xl text-gold">✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex" style={{ x, skewX: skew }}>
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  const skills = technicalArsenal.flatMap((g) => g.skills);
  const half = Math.ceil(skills.length / 2);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative space-y-2 border-y border-line py-10 sm:py-14" aria-label="Technologies">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent sm:w-48" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent sm:w-48" />
        <VelocityRow items={skills.slice(0, half)} baseVelocity={-0.5} serif />
        <VelocityRow items={skills.slice(half)} baseVelocity={0.5} serif={false} />
      </div>
    </MotionConfig>
  );
}
