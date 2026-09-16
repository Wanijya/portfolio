import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';

export default function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const tween = gsap.fromTo(
      ref.current,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', transformOrigin: 'left', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: 2, background: 'var(--color-accent)', zIndex: 950, transformOrigin: 'left' }}
    />
  );
}
