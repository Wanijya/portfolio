import { useRef } from 'react';
import TextReveal from '../ui/TextReveal';
import DrawPath from '../svg/DrawPath';
import Button from '../ui/Button';
import styles from './Manifesto.module.css';

export default function Manifesto() {
  const ref = useRef(null);
  return (
    <section ref={ref} className={`section ${styles.manifesto}`}>
      <DrawPath
        className={styles.squiggle}
        triggerRef={ref}
        viewBox="0 0 1440 400"
        d="M-20 220 C 180 40, 380 380, 600 200 S 980 20, 1180 220 S 1400 380, 1500 180"
        strokeWidth={1.5}
      />
      <div className="container">
        <span className="eyebrow">Manifesto</span>
        <TextReveal as="h2" className={`display display--md ${styles.text}`} stagger={0.02}>
          I build software end to end: scalable backends in Java and Node.js, fast interfaces in Next.js, and cloud infrastructure that just works.
        </TextReveal>
        <div className={styles.row}>
          <TextReveal as="p" className="lead muted" stagger={0.012} delay={0.2}>
            2 years of experience shipping full-stack products, and open to freelance projects of any size.
          </TextReveal>
          <Button to="/about" variant="ghost">More about me</Button>
        </div>
      </div>
    </section>
  );
}
