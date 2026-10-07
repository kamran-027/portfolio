import { MotionConfig, motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { technicalArsenal } from '../../data/projects';
import RevealText from './RevealText';

const GLYPHS = ['◈', '⌘', '⬢'];

function ArsenalCard({ group, index }: { group: (typeof technicalArsenal)[number]; index: number }) {
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const glow = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgba(216,181,109,0.14), transparent 70%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      onPointerLeave={() => {
        mx.set(-200);
        my.set(-200);
      }}
      className="group relative overflow-hidden rounded-3xl border border-line bg-ink-100/60 p-7 transition-colors duration-500 hover:border-gold/25 sm:p-8"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div className="relative space-y-8">
        <div className="flex items-start justify-between">
          <span className="text-3xl text-gold transition-transform duration-700 group-hover:rotate-180">{GLYPHS[index % GLYPHS.length]}</span>
          <span className="font-mono text-xs text-ivory-dim">
            {String(group.skills.length).padStart(2, '0')} tools
          </span>
        </div>
        <h3 className="font-serif text-4xl italic text-ivory sm:text-5xl">{group.category}</h3>
        <motion.ul
          className="flex flex-wrap gap-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.04, delayChildren: 0.3 + index * 0.12 }}
        >
          {group.skills.map((skill) => (
            <motion.li
              key={skill}
              variants={{
                hidden: { opacity: 0, y: 12, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{ y: -3 }}
              className="cursor-default rounded-full border border-line bg-ink/60 px-3.5 py-1.5 font-mono text-[11px] text-ivory-muted transition-colors hover:border-gold/50 hover:bg-gold/10 hover:text-gold-light"
            >
              {skill}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  );
}

export default function Arsenal() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="stack" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-5">
            <span className="eyebrow">( Technical arsenal )</span>
            <h2 className="text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.92] tracking-tightest text-ivory">
              <RevealText text="Tools of" /> <RevealText text="the craft." wordClassName="font-serif font-normal italic text-gold-gradient" delay={0.1} />
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ivory-muted">
            From agent graphs and retrieval pipelines to the databases and infrastructure that keep them fast.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {technicalArsenal.map((group, i) => (
            <ArsenalCard key={group.category} group={group} index={i} />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
