import styles from './SkillGroup.module.css';

export default function SkillGroup({ group, index }) {
  return (
    <div className={styles.group} data-skill-group>
      <header className={styles.header}>
        <span className={styles.num} style={{ color: group.accent }}>0{index + 1}</span>
        <h3 className={styles.title}>{group.title}</h3>
      </header>
      <ul className={styles.list}>
        {group.skills.map((s) => (
          <li key={s.name} className={styles.item}>
            <div className={styles.row}>
              <span>{s.name}</span>
              <span className={styles.value} data-skill-value={s.level}>0</span>
            </div>
            <div className={styles.track}>
              <span className={styles.bar} data-skill-bar={s.level} style={{ background: group.accent }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
