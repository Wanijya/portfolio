import PageTransition from '../components/ui/PageTransition';
import Seo from '../components/ui/Seo';
import TextReveal from '../components/ui/TextReveal';
import Magnetic from '../components/ui/Magnetic';
import ContactForm from '../components/contact/ContactForm';
import MorphingBlob from '../components/svg/MorphingBlob';
import ArrowIcon from '../components/svg/ArrowIcon';
import useLocalTime from '../hooks/useLocalTime';
import { site } from '../config/site';
import { socials } from '../data/socials';
import styles from './Contact.module.css';

export default function Contact() {
  const time = useLocalTime();

  return (
    <PageTransition>
      <Seo title="Contact" description={`Get in touch with ${site.name}.`} />

      <section className={`section ${styles.hero}`}>
        <MorphingBlob className={styles.blob} seed={11} colors={['#c8f31d', '#0ea5e9']} duration={8} />
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 className={`display display--xl ${styles.title}`}>
            <TextReveal as="span" mode="chars" stagger={0.035}>Let&apos;s</TextReveal>
            <TextReveal as="span" mode="chars" stagger={0.035} delay={0.2} className="outline-text">create</TextReveal>
            <TextReveal as="span" mode="chars" stagger={0.035} delay={0.4}>together</TextReveal>
          </h1>
        </div>
      </section>

      <section className={styles.body}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.info}>
            <div className={styles.block}>
              <span className="eyebrow">Email</span>
              <Magnetic strength={0.15}>
                <a href={`mailto:${site.email}`} className={styles.email} data-cursor="Say hi">
                  {site.email}
                  <ArrowIcon className={styles.arrow} />
                </a>
              </Magnetic>
            </div>
            <div className={styles.block}>
              <span className="eyebrow">Socials</span>
              <ul className={styles.socials}>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noreferrer" className={styles.social}>
                      <span>{s.label}</span>
                      <ArrowIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.block}>
              <span className="eyebrow">Location</span>
              <p className={styles.meta}>{site.location}</p>
              <p className="muted">Local time {time}</p>
            </div>
            <div className={styles.block}>
              <span className="eyebrow">Status</span>
              <p className={styles.meta}><span className={styles.pulse} />{site.availability}</p>
            </div>
          </div>

          <div className={styles.formCol}>
            <TextReveal as="p" className={`display display--sm ${styles.formLead}`} stagger={0.02}>
              Need a full-stack developer for your next project? Tell me about it and I will get back within 48 hours.
            </TextReveal>
            <ContactForm />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
