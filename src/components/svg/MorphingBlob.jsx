import { useEffect, useId, useMemo, useRef } from 'react';
import { gsap } from '../../utils/gsap';
import { pseudoRandom } from '../../utils/math';

const POINTS = 8;

/** Builds a smooth closed blob path. All paths share the same command structure so GSAP can tween `d`. */
function createBlobPath(seed, radius = 82, variance = 0.3) {
  const cx = 100;
  const cy = 100;
  const pts = [];
  for (let i = 0; i < POINTS; i += 1) {
    const angle = (i / POINTS) * Math.PI * 2;
    const r = radius * (1 - variance / 2 + variance * pseudoRandom(seed + i * 3.7));
    pts.push({ x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r });
  }
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < POINTS; i += 1) {
    const p0 = pts[(i - 1 + POINTS) % POINTS];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % POINTS];
    const p3 = pts[(i + 2) % POINTS];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return `${d} Z`;
}

export default function MorphingBlob({
  className = '',
  colors = ['#7c5cff', '#c8f31d'],
  duration = 6,
  seed = 1,
}) {
  const pathRef = useRef(null);
  const gradId = `blob-${useId().replace(/:/g, '')}`;
  const paths = useMemo(() => [0, 1, 2, 3].map((i) => createBlobPath(seed * 10 + i * 7)), [seed]);

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration, ease: 'sine.inOut' } });
    paths.slice(1).forEach((d) => tl.to(pathRef.current, { attr: { d } }));
    const spin = gsap.to(pathRef.current, { rotate: 360, duration: duration * 8, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    return () => {
      tl.kill();
      spin.kill();
    };
  }, [paths, duration]);

  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="100%" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <path ref={pathRef} d={paths[0]} fill={`url(#${gradId})`} />
    </svg>
  );
}
