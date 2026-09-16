import { experience } from '../../data/experience';
import styles from './Timeline.module.css';

export default function Timeline() {
  return (
    <div className={styles.timeline} data-timeline>
      <span className={styles.line} data-timeline-line />
      <ul className={styles.list}>
        {experience.map((item) => (
          <li key={item.period} className={styles.item} data-timeline-item>
            <span className={styles.dot} />
            <span className={styles.period}>{item.period}</span>
            <div>
              <h3 className={styles.role}>{item.role}</h3>
              <p className={styles.company}>{item.company}</p>
              <p className={styles.text}>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
