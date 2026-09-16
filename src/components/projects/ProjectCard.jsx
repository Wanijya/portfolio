import { forwardRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import ProjectArt from '../svg/ProjectArt';
import ArrowIcon from '../svg/ArrowIcon';
import styles from './ProjectCard.module.css';

const ProjectCard = forwardRef(function ProjectCard({ project, index = 0, variant = 'grid' }, ref) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 160, damping: 20 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), spring);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isGrid = variant === 'grid';

  return (
    <motion.article
      ref={ref}
      className={`${styles.card} ${styles[variant]}`}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      layout={isGrid}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.08 }}
    >
      <a href={project.link} className={styles.link} data-cursor="View" target="_blank" rel="noreferrer">
        <div className={styles.visual} style={{ background: project.gradient }}>
          {project.image ? (
            <img src={project.image} alt={project.title} loading="lazy" className={styles.img} />
          ) : (
            <ProjectArt seed={index + 1} className={styles.art} />
          )}
          <span className={styles.index}>{project.index}</span>
          <span className={styles.arrow}><ArrowIcon /></span>
        </div>
        <div className={styles.meta}>
          <div className={styles.row}>
            <h3 className={styles.title}>{project.title}</h3>
            <span className={styles.year}>{project.year}</span>
          </div>
          <p className={styles.desc}>{project.description}</p>
          <ul className={styles.tags}>
            <li className={styles.category}>{project.category}</li>
            {project.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </a>
    </motion.article>
  );
});

export default ProjectCard;
