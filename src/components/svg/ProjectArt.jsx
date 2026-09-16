import { pseudoRandom } from '../../utils/math';

/** Generative placeholder artwork so cards look designed even without images. */
export default function ProjectArt({ seed = 0, className = '' }) {
  const shapes = Array.from({ length: 5 }, (_, i) => {
    const rnd = pseudoRandom(seed * 13 + i * 5);
    return {
      cx: 60 + rnd * 280,
      cy: 60 + pseudoRandom(seed * 7 + i * 11) * 180,
      r: 30 + pseudoRandom(seed * 3 + i) * 90,
      dash: i % 2 === 0 ? '6 10' : '2 6',
      dur: 30 + i * 12,
    };
  });

  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" aria-hidden="true">
      {shapes.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} stroke="rgba(255,255,255,.55)" strokeWidth="1" strokeDasharray={s.dash}>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from={`0 ${s.cx} ${s.cy}`}
            to={`${i % 2 ? -360 : 360} ${s.cx} ${s.cy}`}
            dur={`${s.dur}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
      <path
        d={`M0 ${220 + pseudoRandom(seed) * 40} C 100 ${140 + pseudoRandom(seed + 1) * 80}, 300 ${260 - pseudoRandom(seed + 2) * 80}, 400 ${200 + pseudoRandom(seed + 3) * 40}`}
        stroke="rgba(255,255,255,.75)"
        strokeWidth="1.5"
      />
    </svg>
  );
}
