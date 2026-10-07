import { motion } from 'framer-motion';

const BLIPS = [
  { x: 68, y: 30, label: 'growth trigger', delay: 0.4 },
  { x: 28, y: 38, label: 'exec dossier', delay: 1.4 },
  { x: 60, y: 72, label: 'battlecard', delay: 2.4 },
  { x: 36, y: 66, label: 'outreach', delay: 3.2 },
];

/** DossierAI: a radar sweeping a market and surfacing signals. */
export default function RadarVisual() {
  return (
    <div className="flex h-full w-full items-center justify-center [container-type:size]">
      <div className="relative aspect-square" style={{ width: 'min(100cqw, 100cqh)' }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="radar-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(216,181,109,0.10)" />
            <stop offset="100%" stopColor="rgba(216,181,109,0)" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="46" fill="url(#radar-bg)" />
        {[14, 26, 38, 46].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="rgba(243,239,230,0.09)" strokeWidth="0.3" />
        ))}
        <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(243,239,230,0.07)" strokeWidth="0.3" />
        <line x1="50" y1="4" x2="50" y2="96" stroke="rgba(243,239,230,0.07)" strokeWidth="0.3" />
      </svg>

      <motion.div
        className="absolute inset-[4%] rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, rgba(216,181,109,0.45), rgba(216,181,109,0) 70deg, transparent 360deg)',
          maskImage: 'radial-gradient(circle, black 70%, transparent 71%)',
          WebkitMaskImage: 'radial-gradient(circle, black 70%, transparent 71%)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />

      {BLIPS.map((blip) => (
        <motion.div
          key={blip.label}
          className="absolute flex items-center gap-2"
          style={{ left: `${blip.x}%`, top: `${blip.y}%` }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 0.8] }}
          transition={{ duration: 4, times: [0, 0.1, 0.75, 1], repeat: Infinity, delay: blip.delay }}
        >
          <span className="relative flex h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-light" />
          </span>
          <span className="-translate-y-1/2 whitespace-nowrap rounded border border-gold/30 bg-ink/80 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gold-light backdrop-blur sm:text-[10px]">
            {blip.label}
          </span>
        </motion.div>
      ))}
      </div>
    </div>
  );
}
