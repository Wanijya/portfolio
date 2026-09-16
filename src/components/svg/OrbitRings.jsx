const RINGS = [
  { r: 60, dash: '2 10', dur: 40, color: 'var(--color-accent)' },
  { r: 95, dash: '1 6', dur: 60, color: 'var(--color-fg)', reverse: true },
  { r: 130, dash: '4 14', dur: 90, color: 'var(--color-accent-2)' },
  { r: 165, dash: '1 3', dur: 120, color: 'var(--color-fg)', reverse: true },
];

/** Decorative rotating dashed orbits with satellites, animated with SMIL. */
export default function OrbitRings({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 360 360" fill="none" aria-hidden="true">
      {RINGS.map(({ r, dash, dur, color, reverse }) => (
        <g key={r} opacity="0.5">
          <circle cx="180" cy="180" r={r} stroke={color} strokeWidth="1" strokeDasharray={dash}>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from={reverse ? `360 180 180` : `0 180 180`}
              to={reverse ? `0 180 180` : `360 180 180`}
              dur={`${dur}s`}
              repeatCount="indefinite"
            />
          </circle>
          <circle cx={180 + r} cy="180" r="3" fill={color}>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from={reverse ? `0 180 180` : `360 180 180`}
              to={reverse ? `360 180 180` : `0 180 180`}
              dur={`${dur / 3}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
      <circle cx="180" cy="180" r="6" fill="var(--color-accent)" />
    </svg>
  );
}
