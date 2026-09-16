import { useId } from 'react';

/**
 * "W" monogram for Wanijya Bisen.
 * - Outer orbit ring
 * - Gradient arc that slowly rotates (CSS: .logo__arc)
 * - Sharp W mark that redraws itself on hover (CSS: .logo__mark)
 * - Pulsing accent dot above the centre peak (CSS: .logo__dot)
 */
export default function AnimatedLogo({ size = 40, className = '' }) {
  const gradId = `logo-grad-${useId().replace(/:/g, '')}`;

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c8f31d" />
          <stop offset="100%" stopColor="#7c5cff" />
        </linearGradient>
      </defs>

      {/* orbit */}
      <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" className="logo__ring" />

      {/* rotating gradient arc */}
      <path
        d="M32 1 A30 30 0 0 1 62 32"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinecap="round"
        className="logo__arc"
      />

      {/* W monogram */}
      <path
        d="M15 30 L22 46 L32 28 L42 46 L50 20"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="logo__mark"
      />

      {/* accent dot */}
      <circle cx="32" cy="17" r="2.6" fill="#c8f31d" className="logo__dot" />
    </svg>
  );
}
