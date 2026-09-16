import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '../../utils/gsap';
import ProjectCard from '../projects/ProjectCard';
import ArrowIcon from '../svg/ArrowIcon';
import { featuredProjects } from '../../data/projects';
import styles from './FeaturedWork.module.css';

/** Pinned horizontal scroll gallery on desktop, vertical stack on mobile. */
export default function FeaturedWork() {
  const root = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className={styles.section}>
      <div className={`container ${styles.header}`}>
        <span className="eyebrow">Selected work</span>
        <h2 className="display display--md">Featured <span className="outline-text">projects</span></h2>
      </div>
      <div ref={track} className={styles.track}>
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} variant="horizontal" />
        ))}
        <Link to="/projects" className={styles.end} data-cursor="All work">
          <span className={styles.endText}>View all<br />projects</span>
          <span className={styles.endIcon}><ArrowIcon /></span>
        </Link>
      </div>
    </section>
  );
}
