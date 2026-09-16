import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';
import HeroScene from '../three/HeroScene';
import MorphingBlob from '../svg/MorphingBlob';
import ErrorBoundary from '../ui/ErrorBoundary';
import Button from '../ui/Button';
import { site } from '../../config/site';
import styles from './Hero.module.css';

const LINES = ['Software', 'Developer', 'Full Stack'];

function SplitChars({ text }) {
  return Array.from(text).map((char, i) => (
    <span key={i} className={styles.char} data-hero-char>{char === ' ' ? '\u00A0' : char}</span>
  ));
}

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.3 });
      tl.fromTo('[data-hero-char]', { yPercent: 120, rotate: 8 }, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.025 })
        .fromTo('[data-hero-fade]', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, '-=0.9')
        .fromTo('[data-hero-scene]', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' }, 0);

      gsap.to('[data-hero-parallax]', {
        yPercent: 25, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.to('[data-hero-scroll-line]', { scaleY: 0, transformOrigin: 'top', repeat: -1, yoyo: true, duration: 1.3, ease: 'power2.inOut' });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={styles.hero}>
      <div className={styles.scene} data-hero-scene>
        <ErrorBoundary fallback={null}>
          <HeroScene />
        </ErrorBoundary>
      </div>
      <MorphingBlob className={styles.blob} seed={3} duration={7} />

      <div className={`container ${styles.inner}`}>
        <div data-hero-parallax>
          <span className={`eyebrow ${styles.eyebrow}`} data-hero-fade>
            <span className={styles.dot} />{site.availability}
          </span>
          <h1 className={`display display--xl ${styles.title}`}>
            {LINES.map((line, i) => (
              <span key={line} className={`${styles.line} ${i === 2 ? styles.lineOutline : ''}`}>
                <span className={styles.lineInner}><SplitChars text={line} /></span>
              </span>
            ))}
          </h1>
        </div>

        <div className={styles.bottom}>
          <p className={`lead ${styles.tagline}`} data-hero-fade>{site.tagline}</p>
          <div className={styles.actions} data-hero-fade>
            <Button to="/projects">View projects</Button>
            <Button to="/contact" variant="ghost">Let&apos;s talk</Button>
          </div>
        </div>

        <div className={styles.meta} data-hero-fade>
          <span>{site.location}</span>
          <span className={styles.scrollHint}><span className={styles.scrollLine} data-hero-scroll-line />Scroll</span>
          <span>{site.role}</span>
        </div>
      </div>
    </section>
  );
}
