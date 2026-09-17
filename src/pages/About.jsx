import { useEffect, useRef } from 'react';
import { gsap } from '../utils/gsap';
import PageTransition from '../components/ui/PageTransition';
import Seo from '../components/ui/Seo';
import TextReveal from '../components/ui/TextReveal';
import SectionHeading from '../components/ui/SectionHeading';
import Marquee from '../components/ui/Marquee';
import Button from '../components/ui/Button';
import Timeline from '../components/about/Timeline';
import DrawPath from '../components/svg/DrawPath';
import AnimatedLogo from '../components/svg/AnimatedLogo';
import { site } from '../config/site';
import { interests, stats } from '../data/experience';
import styles from './About.module.css';

export default function About() {
  const root = useRef(null);
  const timelineSection = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-portrait]', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'power4.inOut', delay: 0.5 });
      gsap.to('[data-portrait-img]', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '[data-portrait]', start: 'top bottom', end: 'bottom top', scrub: true },
      });

      gsap.utils.toArray('[data-counter]').forEach((el) => {
        const target = Number(el.dataset.counter);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target, duration: 2, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v); },
        });
      });

      gsap.fromTo('[data-timeline-line]', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '[data-timeline]', start: 'top 70%', end: 'bottom 60%', scrub: true },
      });
      gsap.utils.toArray('[data-timeline-item]').forEach((item) => {
        gsap.fromTo(item, { opacity: 0, x: -40 }, {
          opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 80%', once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <Seo title="About" description={`About ${site.name}, ${site.role}.`} />
      <div ref={root}>
        <section className={`section ${styles.hero}`}>
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <span className="eyebrow">About me</span>
              <h1 className={`display display--xl ${styles.title}`}>
                <TextReveal as="span" mode="chars" stagger={0.04}>Hello,</TextReveal>
                <TextReveal as="span" mode="chars" stagger={0.04} delay={0.2} className="outline-text">I&apos;m</TextReveal>
                <TextReveal as="span" mode="chars" stagger={0.04} delay={0.4} className={styles.name}>{site.name.split(' ')[0]}</TextReveal>
              </h1>
            </div>
            <div className={styles.portrait} data-portrait>
              {site.portrait ? (
                <img src={site.portrait} alt={site.name} className={styles.portraitImg} data-portrait-img />
              ) : (
                <div className={`${styles.portraitImg} ${styles.portraitFallback}`} data-portrait-img>
                  <AnimatedLogo size={120} />
                </div>
              )}
            </div>
          </div>
        </section>

        <section className={`section ${styles.bio}`}>
          <div className={`container ${styles.bioGrid}`}>
            <span className={`eyebrow ${styles.sticky}`}>Who I am</span>
            <div className={styles.bioText}>
              <TextReveal as="p" className={`display display--sm ${styles.bioLead}`} stagger={0.02}>
                I&apos;m Wanijya Bisen, a full-stack software developer who likes owning a product end to end, from the database schema to the last animation frame.
              </TextReveal>
              <TextReveal as="p" className="lead muted" stagger={0.01}>
                With 2 years of hands-on experience, I build web applications using JavaScript, TypeScript and Next.js on the front end, and Java, Spring Boot and Node.js on the back end, backed by PostgreSQL and MongoDB.
              </TextReveal>
              <TextReveal as="p" className="lead muted" stagger={0.01}>
                I ship with Docker, Kubernetes and AWS, connect services with RabbitMQ, and bring interfaces to life with GSAP and Three.js. I am available for freelance work and can handle everything a full-stack project needs.
              </TextReveal>
              <div className={styles.actions}>
                <Button to="/contact" variant="ghost"> Hire me for freelance </Button>
                <Button href={site.resumeUrl} variant="ghost" target="_blank" rel="noopener noreferrer">
                  View Resume
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.stats}>
          <div className="container">
            <ul className={styles.statList}>
              {stats.map((s) => (
                <li key={s.label} className={styles.stat}>
                  <span className={styles.statValue}>
                    <span data-counter={s.value}>0</span>{s.suffix}
                  </span>
                  <span className={styles.statLabel}>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section ref={timelineSection} className={`section ${styles.experience}`}>
          <DrawPath
            className={styles.squiggle}
            triggerRef={timelineSection}
            viewBox="0 0 200 1000"
            d="M100 0 C 20 150, 180 250, 100 400 S 20 650, 100 800 S 180 950, 100 1000"
            stroke="var(--color-accent-2)"
            strokeWidth={1.5}
            start="top 60%"
            end="bottom 80%"
          />
          <div className="container">
            <SectionHeading eyebrow="Experience" title="My journey" size="display--lg" />
            <Timeline />
          </div>
        </section>

        <section className={styles.interests}>
          <span className={`eyebrow ${styles.interestsLabel}`}>Beyond code</span>
          <Marquee speed={30}>
            {interests.map((i) => (
              <span key={i} className={styles.interest}>{i}<span className={styles.sep}>✦</span></span>
            ))}
          </Marquee>
        </section>
      </div>
    </PageTransition>
  );
}
