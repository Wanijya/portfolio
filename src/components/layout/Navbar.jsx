import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedLogo from '../svg/AnimatedLogo';
import Button from '../ui/Button';
import { navLinks, site } from '../../config/site';
import { socials } from '../../data/socials';
import { useLenis } from '../../context/SmoothScrollContext';
import styles from './Navbar.module.css';

const EASE = [0.76, 0, 0.24, 1];

const overlayVariants = {
  closed: { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.7, ease: EASE, delay: 0.25 } },
  open: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.8, ease: EASE } },
};
const listVariants = {
  closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
  open: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
};
const itemVariants = {
  closed: { y: 60, opacity: 0, transition: { duration: 0.4, ease: EASE } },
  open: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wasOpen = useRef(false);
  const lenis = useLenis();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!lenis) return undefined;
    const onScroll = ({ scroll, direction }) => {
      setScrolled(scroll > 40);
      setHidden(direction === 1 && scroll > 240);
    };
    lenis.on('scroll', onScroll);
    return () => lenis.off('scroll', onScroll);
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else if (wasOpen.current) lenis.start();
    wasOpen.current = open;
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${hidden && !open ? styles.hidden : ''} ${scrolled && !open ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.logo} aria-label="Home">
            <AnimatedLogo size={36} />
            <span>{site.name}</span>
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            <ul className={styles.list}>
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink to={link.path} end={link.path === '/'} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.right}>
            <Button to="/contact" variant="ghost" className={styles.cta}>Let&apos;s talk</Button>
            <button
              type="button"
              className={styles.burger}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span className={`${styles.burgerLines} ${open ? styles.burgerOpen : ''}`}>
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <motion.div
        id="mobile-menu"
        className={`${styles.overlay} ${open ? '' : styles.overlayClosed}`}
        variants={overlayVariants}
        initial={false}
        animate={open ? 'open' : 'closed'}
        aria-hidden={!open}
      >
        <motion.ul className={styles.overlayList} variants={listVariants}>
          {navLinks.map((link, i) => (
            <motion.li key={link.path} variants={itemVariants}>
              <NavLink to={link.path} end={link.path === '/'} className={({ isActive }) => `${styles.overlayLink} ${isActive ? styles.overlayLinkActive : ''}`}>
                <small>0{i + 1}</small>
                {link.label}
              </NavLink>
            </motion.li>
          ))}
        </motion.ul>
        <motion.div className={styles.overlayFooter} variants={itemVariants}>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <div className={styles.overlaySocials}>
            {socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
