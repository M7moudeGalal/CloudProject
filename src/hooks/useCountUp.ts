import { useEffect, useRef, useState } from 'react';

interface Options {
  duration?: number;
  decimals?: number;
  start?: number;
}

/** Counts up to `value` once the element is visible. Returns ref + display. */
export function useCountUp(value: number, options: Options = {}) {
  const { duration = 1600, decimals = 0, start = 0 } = options;
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(start);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const run = () => {
      if (started.current) return;
      started.current = true;
      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(start + (value - start) * eased);
        if (t < 1) requestAnimationFrame(tick);
        else setDisplay(value);
      };
      requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      run();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && run()),
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration, start]);

  return {
    ref,
    text: display.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }),
  };
}
