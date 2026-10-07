import { motion } from 'framer-motion';

const ECG =
  'M0 30 L60 30 L70 30 L76 22 L82 30 L92 30 L98 4 L106 52 L112 30 L124 30 L132 24 L140 30 L200 30 L210 30 L216 22 L222 30 L232 30 L238 4 L246 52 L252 30 L264 30 L272 24 L280 30 L340 30';

/** PulseAI: a heartbeat trace drawing across the strip. */
export default function PulseVisual() {
  return (
    <svg viewBox="0 0 340 60" preserveAspectRatio="none" className="h-full w-full">
      <path d={ECG} fill="none" stroke="rgba(245,158,11,0.15)" strokeWidth="1" />
      <motion.path
        d={ECG}
        fill="none"
        stroke="#f59e0b"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: 'drop-shadow(0 0 6px rgba(245,158,11,0.7))' }}
        initial={{ pathLength: 0, pathOffset: 0 }}
        animate={{ pathLength: [0, 0.35, 0.35], pathOffset: [0, 0, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'linear', times: [0, 0.3, 1] }}
      />
    </svg>
  );
}
