/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Options {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  stagger?: boolean;
}

/**
 * Adds the `is-visible` class to the ref's element when it scrolls into view.
 * Pair with the `.reveal` / `.stagger` utilities in index.css to drive
 * scroll-triggered fade-up animations.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(options: Options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true, stagger = false } = options;
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  const className = stagger ? 'stagger' : 'reveal';
  return { ref, visible, className: `${className} ${visible ? 'is-visible' : ''}` };
}

/** Convenience wrapper that applies the reveal class to a wrapping element. */
export function Reveal({
  children,
  stagger = false,
  className = '',
  as: Tag = 'div',
  ...rest
}: {
  children: ReactNode;
  stagger?: boolean;
  className?: string;
  as?: 'div' | 'section' | 'ul' | 'li';
} & Omit<React.HTMLAttributes<HTMLElement>, 'children'>) {
  const { ref, className: revealClass } = useScrollReveal<HTMLDivElement>({ stagger });
  return (
    // @ts-expect-error — dynamic tag is fine for our limited set
    <Tag ref={ref} className={`${revealClass} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
