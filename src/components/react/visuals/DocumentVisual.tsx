import { motion } from 'framer-motion';

const ROWS = [
  { w: '55%', h: 'h-2.5', bold: true },
  { w: '35%', h: 'h-1.5' },
  { w: '100%', h: 'h-px', rule: true },
  { w: '30%', h: 'h-2', bold: true },
  { w: '92%', h: 'h-1.5' },
  { w: '84%', h: 'h-1.5' },
  { w: '88%', h: 'h-1.5' },
  { w: '30%', h: 'h-2', bold: true },
  { w: '90%', h: 'h-1.5' },
  { w: '76%', h: 'h-1.5' },
  { w: '30%', h: 'h-2', bold: true },
  { w: '86%', h: 'h-1.5' },
  { w: '60%', h: 'h-1.5' },
];

const CYCLE = 5.5;

/** OpenDraft: raw notes typeset into a single clean LaTeX page. */
export default function DocumentVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-4 sm:gap-6">
      {/* Messy notes */}
      <motion.div
        className="hidden w-[30%] rotate-[-6deg] space-y-2 rounded-lg border border-dashed border-line p-3 sm:block"
        animate={{ opacity: [1, 0.25, 1], x: [0, 12, 0] }}
        transition={{ duration: CYCLE, repeat: Infinity, ease: 'easeInOut' }}
      >
        {['notes.txt', 'shipped X…', 'led migration', 'python, ts', 'todo: metrics'].map((t, i) => (
          <div key={t} className={`font-mono text-[9px] ${i === 0 ? 'text-gold' : 'text-ivory-dim'}`}>
            {t}
          </div>
        ))}
      </motion.div>

      <motion.span
        className="hidden font-mono text-gold sm:block"
        animate={{ x: [0, 6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        →
      </motion.span>

      {/* Typeset page */}
      <div className="relative aspect-[8.5/11] w-[52%] max-w-[220px] rounded-md bg-ivory p-4 shadow-[0_40px_90px_-30px_rgba(216,181,109,0.45)] sm:w-[40%]">
        <div className="space-y-2">
          {ROWS.map((row, i) => (
            <motion.div
              key={i}
              className={`${row.h} origin-left rounded-full ${row.rule ? 'bg-ink/30' : row.bold ? 'bg-ink/80' : 'bg-ink/25'} ${
                i < 2 ? 'mx-auto' : ''
              }`}
              style={{ width: row.w }}
              animate={{ scaleX: [0, 1, 1, 0] }}
              transition={{
                duration: CYCLE,
                times: [0, 0.18 + i * 0.03, 0.85, 1],
                repeat: Infinity,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}
        </div>
        <motion.div
          className="absolute -right-3 -top-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ink"
          animate={{ scale: [0, 0, 1, 1, 0], rotate: [-30, -30, 0, 0, 0] }}
          transition={{ duration: CYCLE, times: [0, 0.55, 0.65, 0.88, 1], repeat: Infinity }}
        >
          <svg viewBox="0 0 36 36" className="absolute inset-0 h-full w-full -rotate-90">
            <motion.circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="#d8b56d"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{ pathLength: [0, 0, 0.94, 0.94] }}
              transition={{ duration: CYCLE, times: [0, 0.6, 0.8, 1], repeat: Infinity }}
            />
          </svg>
          <span className="font-mono text-[8px] uppercase text-gold-light">ATS</span>
        </motion.div>
        <div className="absolute bottom-2 right-3 font-mono text-[8px] text-ink/50">resume.pdf · 1 page</div>
      </div>
    </div>
  );
}
