import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return undefined;
    const dot = dotRef.current;
    const ring = ringRef.current;
    document.body.classList.add('has-cursor');

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });

    const onMove = (e) => {
      dotX(e.clientX); dotY(e.clientY);
      ringX(e.clientX); ringY(e.clientY);
    };
    const onOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      ring.classList.toggle('is-hover', Boolean(target));
      ring.dataset.label = target?.dataset.cursor || '';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.body.classList.remove('has-cursor');
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor cursor--ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor cursor--dot" aria-hidden="true" />
    </>
  );
}
