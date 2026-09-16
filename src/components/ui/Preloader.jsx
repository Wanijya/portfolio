import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';
import styles from './Preloader.module.css';

export default function Preloader({ onReveal, onFinish }) {
  const root = useRef(null);
  const counterRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      const tl = gsap.timeline({ onComplete: onFinish });

      tl.to(counter, {
        value: 100,
        duration: 1.8,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (counterRef.current) counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0');
        },
      }, 0)
        .fromTo(pathRef.current, { strokeDashoffset: 170 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0)
        .to(`.${styles.content}`, { yPercent: -30, opacity: 0, duration: 0.5, ease: 'power3.in' })
        .add(() => onReveal())
        .to(`.${styles.panel}`, { yPercent: -100, duration: 1, ease: 'power4.inOut', stagger: 0.08 }, '-=0.1');
    }, root);
    return () => ctx.revert();
  }, [onReveal, onFinish]);

  return (
    <div ref={root} className={styles.root} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <div key={i} className={styles.panel} />)}
      <div className={styles.content}>
        <svg className={styles.mark} viewBox="0 0 64 64" fill="none">
          <path
            ref={pathRef}
            d="M14 30 L22 46 L32 28 L42 46 L50 20 M12 32 A20 20 0 1 0 52 32"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="170"
          />
        </svg>
        <span ref={counterRef} className={styles.counter}>000</span>
        <span className={styles.label}>Loading experience</span>
      </div>
    </div>
  );
}
