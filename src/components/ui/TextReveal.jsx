import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';

/**
 * Splits a string into words or characters and reveals them with a masked
 * slide-up when the element enters the viewport.
 */
export default function TextReveal({
  as: Tag = 'p',
  children,
  className = '',
  mode = 'words',
  delay = 0,
  stagger = 0.03,
  once = true,
  start = 'top 88%',
}) {
  const ref = useRef(null);
  const text = typeof children === 'string' ? children : String(children ?? '');
  const units = mode === 'chars' ? Array.from(text) : text.split(' ');

  useEffect(() => {
    const el = ref.current;
    const targets = el.querySelectorAll('[data-reveal-unit]');
    const tween = gsap.fromTo(
      targets,
      { yPercent: 110, rotate: 3, opacity: 0 },
      {
        yPercent: 0, rotate: 0, opacity: 1, duration: 1.1, delay, stagger, ease: 'power4.out',
        scrollTrigger: { trigger: el, start, once },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [text, delay, stagger, once, start]);

  return (
    <Tag ref={ref} className={`text-reveal ${className}`} aria-label={text}>
      {units.map((unit, i) => (
        <span key={i} aria-hidden="true">
          <span className="text-reveal__mask">
            <span data-reveal-unit className="text-reveal__unit">{unit === ' ' ? '\u00A0' : unit}</span>
          </span>
          {mode === 'words' && i < units.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
