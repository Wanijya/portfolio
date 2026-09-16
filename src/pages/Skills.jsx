import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap, ScrollTrigger } from '../utils/gsap';
import PageTransition from '../components/ui/PageTransition';
import Seo from '../components/ui/Seo';
import TextReveal from '../components/ui/TextReveal';
import SectionHeading from '../components/ui/SectionHeading';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import SkillGroup from '../components/skills/SkillGroup';
import SkillsScene from '../components/three/SkillsScene';
import OrbitRings from '../components/svg/OrbitRings';
import { process, skillGroups } from '../data/skills';
import styles from './Skills.module.css';

export default function Skills() {
  const root = useRef(null);
  const progress = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '[data-skills-scroll]',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => { progress.current = self.progress; },
      });

      gsap.utils.toArray('[data-skill-bar]').forEach((bar) => {
        const level = Number(bar.dataset.skillBar) / 100;
        gsap.fromTo(bar, { scaleX: 0 }, {
          scaleX: level, duration: 1.4, ease: 'power3.out', transformOrigin: 'left',
          scrollTrigger: { trigger: bar, start: 'top 88%', once: true },
        });
      });
      gsap.utils.toArray('[data-skill-value]').forEach((el) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: Number(el.dataset.skillValue), duration: 1.4, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v); },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <Seo title="Skills" description="Frontend, 3D and motion skills." />
      <div ref={root}>
        <section className={`section ${styles.hero}`}>
          <div className="container">
            <span className="eyebrow">Toolbox</span>
            <TextReveal as="h1" className={`display display--xl ${styles.title}`} mode="chars" stagger={0.04}>Skills</TextReveal>
            <TextReveal as="p" className={`lead muted ${styles.intro}`} stagger={0.012} delay={0.3}>
              Full-stack by default: frontend, backend, databases and cloud. These are the tools I work with every day.
            </TextReveal>
          </div>
        </section>

        <section className={styles.split} data-skills-scroll>
          <div className={`container ${styles.splitGrid}`}>
            <div className={styles.sceneCol}>
              <div className={styles.sceneSticky}>
                <ErrorBoundary fallback={<OrbitRings className={styles.ringsFallback} />}>
                  <SkillsScene progress={progress} />
                </ErrorBoundary>
                <span className={styles.sceneHint}>Scroll to rotate</span>
              </div>
            </div>
            <div className={styles.groups}>
              {skillGroups.map((g, i) => <SkillGroup key={g.title} group={g} index={i} />)}
            </div>
          </div>
        </section>

        <section className={`section ${styles.process}`}>
          <OrbitRings className={styles.rings} />
          <div className="container">
            <SectionHeading eyebrow="How I work" title="Process" size="display--lg" mode="chars" />
            <ol className={styles.steps}>
              {process.map((p, i) => (
                <motion.li
                  key={p.step}
                  className={styles.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                >
                  <span className={styles.stepNum}>{p.step}</span>
                  <h3 className={styles.stepTitle}>{p.title}</h3>
                  <p className={styles.stepText}>{p.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
