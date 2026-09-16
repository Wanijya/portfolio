import { motion } from 'framer-motion';
import OrbitRings from '../svg/OrbitRings';
import SectionHeading from '../ui/SectionHeading';
import styles from './Services.module.css';

const SERVICES = [
  { n: '01', title: 'Full-Stack Web Apps', text: 'End-to-end products with Next.js and TypeScript on the front end and Java, Spring Boot or Node.js APIs behind them.' },
  { n: '02', title: 'Backend & APIs', text: 'REST and event-driven services with Spring Boot, Node.js and RabbitMQ, backed by PostgreSQL and MongoDB.' },
  { n: '03', title: 'Cloud & DevOps', text: 'Dockerised deployments, Kubernetes clusters, AWS infrastructure and CI/CD pipelines that ship safely.' },
  { n: '04', title: 'Creative Frontend', text: 'Scroll-driven animations, 3D scenes and micro-interactions with GSAP and Three.js that make products memorable.' },
];

export default function Services() {
  return (
    <section className={`section ${styles.services}`}>
      <OrbitRings className={styles.rings} />
      <div className="container">
        <SectionHeading eyebrow="What I do" title="Services" size="display--lg" mode="chars" />
        <ul className={styles.list}>
          {SERVICES.map((s, i) => (
            <motion.li
              key={s.n}
              className={styles.item}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            >
              <span className={styles.num}>{s.n}</span>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.text}>{s.text}</p>
              <span className={styles.bar} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
