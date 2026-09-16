import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';

const WAVES = [
  'M0 60 C 240 120, 480 0, 720 60 S 1200 120, 1440 60 L1440 0 L0 0 Z',
  'M0 60 C 240 0, 480 120, 720 60 S 1200 0, 1440 60 L1440 0 L0 0 Z',
];

export default function WaveDivider({ className = '', fill = 'var(--color-bg)' }) {
  const ref = useRef(null);

  useEffect(() => {
    const tween = gsap.to(ref.current, {
      attr: { d: WAVES[1] },
      duration: 4,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
    return () => tween.kill();
  }, []);

  return (
    <svg className={className} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path ref={ref} d={WAVES[0]} fill={fill} />
    </svg>
  );
}
