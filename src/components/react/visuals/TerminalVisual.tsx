import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const LINES = [
  { text: '$ npx @kamrankhan027/probe-ai ./openapi.yaml', tone: 'cmd' },
  { text: '◆ parsing OpenAPI 3.0 spec', tone: 'muted' },
  { text: '◆ planning edge-case scenarios', tone: 'muted' },
  { text: '✓ GET  /users/{id}     404 handled', tone: 'ok' },
  { text: '✓ POST /orders         422 validated', tone: 'ok' },
  { text: '✗ PATCH /orders/{id}   500 on null body', tone: 'err' },
  { text: '→ postman_collection.json exported', tone: 'gold' },
] as const;

const TONE: Record<(typeof LINES)[number]['tone'], string> = {
  cmd: 'text-ivory',
  muted: 'text-ivory-dim',
  ok: 'text-emerald-300/90',
  err: 'text-rose-300/90',
  gold: 'text-gold-light',
};

/** ProbeAI: a CLI session that types itself out on a loop. */
export default function TerminalVisual() {
  const [visible, setVisible] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const done = visible >= LINES.length;
    const id = window.setTimeout(
      () => {
        if (done) {
          setVisible(0);
          setCycle((c) => c + 1);
        } else {
          setVisible((v) => v + 1);
        }
      },
      done ? 2600 : visible === 0 ? 700 : 520,
    );
    return () => window.clearTimeout(id);
  }, [visible]);

  return (
    <div className="flex h-full w-full items-center justify-center p-2">
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-line bg-[#0b0b0d] shadow-[0_30px_80px_-30px_rgba(216,181,109,0.25)]">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 font-mono text-[10px] text-ivory-dim">probe-ai — zsh</span>
        </div>
        <div className="min-h-[190px] space-y-1.5 p-4 font-mono text-[10px] leading-relaxed sm:text-[11px]">
          <AnimatePresence mode="popLayout">
            {LINES.slice(0, visible).map((line, i) => (
              <motion.div
                key={`${cycle}-${i}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`whitespace-pre ${TONE[line.tone]}`}
              >
                {line.text}
              </motion.div>
            ))}
          </AnimatePresence>
          <motion.span
            className="inline-block h-3.5 w-1.5 translate-y-0.5 bg-gold"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>
      </div>
    </div>
  );
}
