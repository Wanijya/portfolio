import Marquee from '../ui/Marquee';
import { marqueeSkills } from '../../data/skills';
import styles from './SkillsMarquee.module.css';

export default function SkillsMarquee() {
  return (
    <div className={styles.band}>
      <Marquee speed={36}>
        {marqueeSkills.map((s) => (
          <span key={s} className={styles.item}>{s}<span className={styles.sep}>✦</span></span>
        ))}
      </Marquee>
      <Marquee speed={44} reverse className={styles.outline}>
        {marqueeSkills.slice().reverse().map((s) => (
          <span key={s} className={styles.item}>{s}<span className={styles.sep}>✦</span></span>
        ))}
      </Marquee>
    </div>
  );
}
