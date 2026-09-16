import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';

export default function Marquee({ children, speed = 40, reverse = false, className = '' }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const tween = gsap.fromTo(
      trackRef.current,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration: speed, ease: 'none', repeat: -1 },
    );
    return () => tween.kill();
  }, [speed, reverse]);

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div ref={trackRef} className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group">{children}</div>
      </div>
    </div>
  );
}
