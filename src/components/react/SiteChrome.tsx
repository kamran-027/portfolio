import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { useEffect, useRef, useState } from 'react';
import { markIntroDone } from '../../lib/intro';
import Cursor from './Cursor';
import Nav from './Nav';
import Preloader from './Preloader';

const SEEN_KEY = 'kk-intro-seen';

function introAlreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

/** Global island: preloader, smooth scrolling, custom cursor, nav and progress bar. */
export default function SiteChrome() {
  const lenisRef = useRef<Lenis | null>(null);
  const [skipIntro, setSkipIntro] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const skip = reduced || introAlreadySeen();
    setSkipIntro(skip);

    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -40 },
      autoRaf: true,
    });
    lenisRef.current = lenis;
    if (!skip) lenis.stop();
    return () => lenis.destroy();
  }, []);

  const handleIntroComplete = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // Private mode or blocked storage: the intro simply replays next visit.
    }
    lenisRef.current?.start();
    markIntroDone();
  };

  return (
    <MotionConfig reducedMotion="user">
      <Preloader skip={skipIntro} onComplete={handleIntroComplete} />
      <Nav />
      <Cursor />
    </MotionConfig>
  );
}
