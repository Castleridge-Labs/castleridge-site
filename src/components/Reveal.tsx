'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Reveal — scroll progression primitive.
 *
 * Adds `.is-revealed` to the element once it enters the viewport. The class is
 * applied directly to the DOM node (no React state) so there is no cascading
 * render per observed element. All motion is CSS-driven, so reduced-motion
 * handling lives in globals.css and content is always present in the DOM.
 */
export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article' | 'header' | 'footer';
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      node.classList.add('is-revealed');
      return;
    }

    // Keep the server-rendered page visible when JavaScript is unavailable.
    // Only elements we can actively observe enter the pending reveal state.
    node.classList.add('is-reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`reveal ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
