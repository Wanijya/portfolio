import { Link } from 'react-router-dom';
import Marquee from '../ui/Marquee';
import Magnetic from '../ui/Magnetic';
import WaveDivider from '../svg/WaveDivider';
import ArrowIcon from '../svg/ArrowIcon';
import useLocalTime from '../../hooks/useLocalTime';
import { navLinks, site } from '../../config/site';
import { socials } from '../../data/socials';
import { useLenis } from '../../context/SmoothScrollContext';
import styles from './Footer.module.css';

export default function Footer() {
  const lenis = useLenis();
  const time = useLocalTime();
  const year = new Date().getFullYear();

  const scrollTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <WaveDivider className={styles.wave} />

      <Marquee speed={28} className={styles.marquee}>
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className={styles.marqueeItem}>
            Let&apos;s work together <span className={styles.star}>✦</span>
          </span>
        ))}
      </Marquee>

      <div className={`container ${styles.inner}`}>
        <div className={styles.cta}>
          <span className="eyebrow">Have an idea?</span>
          <Magnetic strength={0.12}>
            <a href={`mailto:${site.email}`} className={styles.email} data-cursor="Say hi">
              <span>{site.email}</span>
              <ArrowIcon className={styles.arrow} />
            </a>
          </Magnetic>
        </div>

        <div className={styles.grid}>
          <div>
            <h4 className={styles.colTitle}>Sitemap</h4>
            <ul className={styles.colList}>
              {navLinks.map((l) => (
                <li key={l.path}><Link to={l.path} className={styles.footLink}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={styles.colTitle}>Socials</h4>
            <ul className={styles.colList}>
              {socials.map((s) => (
                <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" className={styles.footLink}>{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={styles.colTitle}>Local time</h4>
            <p className={styles.time}>{time}</p>
            <p className="muted">{site.location}</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} {site.name}. All rights reserved.</p>
          <button type="button" onClick={scrollTop} className={styles.top}>
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
