import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import Seo from '../components/ui/Seo';
import TextReveal from '../components/ui/TextReveal';
import ProjectCard from '../components/projects/ProjectCard';
import MorphingBlob from '../components/svg/MorphingBlob';
import { projectCategories, projects } from '../data/projects';
import { ScrollTrigger } from '../utils/gsap';
import styles from './Projects.module.css';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => clearTimeout(id);
  }, [filter]);

  return (
    <PageTransition>
      <Seo title="Projects" description="Selected web, 3D and motion projects." />

      <section className={`section ${styles.head}`}>
        <MorphingBlob className={styles.blob} seed={7} colors={['#ff6b9d', '#7c5cff']} />
        <div className="container">
          <span className="eyebrow">Selected work</span>
          <TextReveal as="h1" className={`display display--xl ${styles.title}`} mode="chars" stagger={0.04}>Projects</TextReveal>
          <div className={styles.headRow}>
            <TextReveal as="p" className="lead muted" stagger={0.012} delay={0.3}>
              A curated selection of things I have designed, built and shipped over the years.
            </TextReveal>
            <div className={styles.filters} role="tablist" aria-label="Filter projects">
              {projectCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={filter === c}
                  className={`${styles.filter} ${filter === c ? styles.filterActive : ''}`}
                  onClick={() => setFilter(c)}
                >
                  {filter === c && (
                    <motion.span layoutId="filter-pill" className={styles.pill} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className={styles.filterLabel}>{c}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className="container">
          <motion.div layout className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
            </AnimatePresence>
          </motion.div>
          <p className={styles.count}><span className="accent">{String(filtered.length).padStart(2, '0')}</span> / {String(projects.length).padStart(2, '0')} projects</p>
        </div>
      </section>
    </PageTransition>
  );
}
