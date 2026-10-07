import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile } from '../../data/projects';
import { useIntroDone } from '../../lib/intro';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'activity', label: 'Activity' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const introDone = useIntroDone();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 400);
    setScrolled(latest > 40);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const { id } of LINKS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const pill = hovered ?? active;

  return (
    <>
      <motion.div
        className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-gold-deep via-gold-light to-gold"
        style={{ scaleX: progress }}
      />
      <AnimatePresence>
        {introDone && (
          <motion.header
            className="fixed inset-x-0 top-4 z-[65] flex justify-center px-4"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: hidden ? -100 : 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: hidden ? 0 : 0.1 }}
          >
            <nav
              className={`flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-colors duration-500 ${
                scrolled ? 'border-line bg-ink-100/70 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)]' : 'border-transparent bg-transparent'
              }`}
              onMouseLeave={() => setHovered(null)}
            >
              <a
                href="#top"
                className="mr-1 flex h-8 w-8 items-center justify-center rounded-full bg-gold font-serif text-[15px] italic text-ink transition-transform hover:rotate-[-8deg]"
                aria-label="Back to top"
              >
                K
              </a>
              {LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onMouseEnter={() => setHovered(link.id)}
                  className={`relative hidden rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors sm:block ${
                    pill === link.id ? 'text-ink' : 'text-ivory-muted hover:text-ivory'
                  }`}
                >
                  {pill === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-ivory"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              ))}
              <a
                href="#work"
                className="rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-muted sm:hidden"
              >
                Work
              </a>
              <a
                href="#contact"
                className="rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-muted sm:hidden"
              >
                Contact
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 rounded-full border border-gold/40 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-light transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                Resume ↗
              </a>
            </nav>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}
