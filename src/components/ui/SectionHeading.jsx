import TextReveal from './TextReveal';
import styles from './SectionHeading.module.css';

export default function SectionHeading({ eyebrow, title, as = 'h2', size = 'display--lg', align = 'left', mode = 'words' }) {
  return (
    <div className={`${styles.heading} ${align === 'center' ? styles.center : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <TextReveal as={as} className={`display ${size}`} mode={mode} stagger={mode === 'chars' ? 0.035 : 0.06}>
        {title}
      </TextReveal>
    </div>
  );
}
