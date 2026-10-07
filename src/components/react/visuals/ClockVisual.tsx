import { motion } from 'framer-motion';

const R = 40;
const slotPath = (startHour: number, hours: number) => {
  const toPoint = (h: number) => {
    const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
    return [50 + R * Math.cos(a), 50 + R * Math.sin(a)];
  };
  const [x1, y1] = toPoint(startHour);
  const [x2, y2] = toPoint(startHour + hours);
  return `M ${x1} ${y1} A ${R} ${R} 0 ${hours > 6 ? 1 : 0} 1 ${x2} ${y2}`;
};

/** Cooked: the clock-face booking wizard, picking an evening slot. */
export default function ClockVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative aspect-square h-[88%] max-h-[340px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="50" r="47" fill="rgba(216,181,109,0.04)" stroke="rgba(243,239,230,0.1)" strokeWidth="0.4" />
        {Array.from({ length: 60 }, (_, i) => {
          const a = (i / 60) * Math.PI * 2;
          const major = i % 5 === 0;
          const r1 = major ? 44 : 45.5;
          return (
            <line
              key={i}
              x1={50 + r1 * Math.cos(a)}
              y1={50 + r1 * Math.sin(a)}
              x2={50 + 47 * Math.cos(a)}
              y2={50 + 47 * Math.sin(a)}
              stroke={major ? 'rgba(243,239,230,0.5)' : 'rgba(243,239,230,0.15)'}
              strokeWidth={major ? 0.6 : 0.3}
            />
          );
        })}
        {[12, 3, 6, 9].map((h) => {
          const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
          return (
            <text
              key={h}
              x={50 + 34 * Math.cos(a)}
              y={50 + 34 * Math.sin(a) + 1.6}
              textAnchor="middle"
              fontSize="4.5"
              fill="rgba(243,239,230,0.55)"
              fontFamily="Instrument Serif, serif"
              fontStyle="italic"
            >
              {h}
            </text>
          );
        })}

        {/* Booked slot arc: 7 → 9 */}
        <motion.path
          d={slotPath(7, 2)}
          fill="none"
          stroke="#d8b56d"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ pathLength: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] }}
          transition={{ duration: 5, times: [0, 0.2, 0.45, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }}
        />

      </svg>

      {/* Hands rotate as whole layers so the pivot is always the dial centre */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: [0, 210, 210, 360] }}
        transition={{ duration: 5, times: [0, 0.4, 0.85, 1], repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <line x1="50" y1="50" x2="50" y2="22" stroke="#f3efe6" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </motion.div>
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <line x1="50" y1="50" x2="50" y2="14" stroke="#d8b56d" strokeWidth="0.6" strokeLinecap="round" />
          <circle cx="50" cy="50" r="2" fill="#d8b56d" />
        </svg>
      </motion.div>
      </div>

      <motion.div
        className="absolute bottom-[8%] right-[6%] rounded-lg border border-gold/30 bg-ink/90 px-3 py-2 backdrop-blur"
        animate={{ opacity: [0, 0, 1, 1, 0], y: [10, 10, 0, 0, 10] }}
        transition={{ duration: 5, times: [0, 0.45, 0.55, 0.85, 1], repeat: Infinity }}
      >
        <div className="font-mono text-[9px] uppercase tracking-wider text-ivory-dim">Chef’s table</div>
        <div className="font-serif text-lg italic text-gold-light">7:00 — 9:00 pm</div>
      </motion.div>
    </div>
  );
}
