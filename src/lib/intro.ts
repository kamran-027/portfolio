import { useEffect, useState } from 'react';

// Islands hydrate independently, so the preloader announces completion through
// a window flag (for late hydrators) plus an event (for early ones).
const INTRO_EVENT = 'portfolio:intro-done';

declare global {
  interface Window {
    __introDone?: boolean;
  }
}

export function markIntroDone() {
  window.__introDone = true;
  window.dispatchEvent(new Event(INTRO_EVENT));
}

export function useIntroDone() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.__introDone) {
      setDone(true);
      return;
    }
    const onDone = () => setDone(true);
    window.addEventListener(INTRO_EVENT, onDone);
    return () => window.removeEventListener(INTRO_EVENT, onDone);
  }, []);

  return done;
}

export function useLocalTime(timeZone: string) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
