import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ScrollTrigger } from '../../utils/gsap';
import styles from './PageTransition.module.css';

const EASE = [0.76, 0, 0.24, 1];

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6, delay: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.4 } },
};

const curtainVariants = {
  initial: { scaleY: 1 },
  animate: { scaleY: 0, transition: { duration: 0.9, ease: EASE } },
  exit: { scaleY: 1, transition: { duration: 0.7, ease: EASE } },
};

export default function PageTransition({ children, className = '' }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <motion.div
        className={styles.curtain}
        variants={curtainVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        aria-hidden="true"
      />
      <motion.main className={`page ${className}`} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        {children}
      </motion.main>
    </>
  );
}
