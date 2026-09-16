import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';

/** SVG stroke that draws itself as the user scrolls through `triggerRef` (or the svg itself). */
export default function DrawPath({
  d,
  viewBox,
  className = '',
  stroke = 'var(--color-accent)',
  strokeWidth = 2,
  triggerRef,
  start = 'top 80%',
  end = 'bottom 40%',
  preserveAspectRatio = 'none',
}) {
  const pathRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: { trigger: triggerRef?.current || path, start, end, scrub: 1 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [d, triggerRef, start, end]);

  return (
    <svg className={className} viewBox={viewBox} fill="none" preserveAspectRatio={preserveAspectRatio} aria-hidden="true">
      <path
        ref={pathRef}
        d={d}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
