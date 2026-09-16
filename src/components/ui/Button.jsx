import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';
import ArrowIcon from '../svg/ArrowIcon';
import styles from './Button.module.css';

export default function Button({ children, to, href, variant = 'primary', icon = true, className = '', ...rest }) {
  const classes = `${styles.btn} ${styles[variant]} ${className}`;

  const content = (
    <>
      <span className={styles.label}>
        <span className={styles.labelInner}>{children}</span>
        <span className={styles.labelInner} aria-hidden="true">{children}</span>
      </span>
      {icon && (
        <span className={styles.icon}>
          <ArrowIcon />
        </span>
      )}
    </>
  );

  let element;
  if (to) {
    element = <Link to={to} className={classes} {...rest}>{content}</Link>;
  } else if (href) {
    element = <a href={href} className={classes} target="_blank" rel="noreferrer" {...rest}>{content}</a>;
  } else {
    element = <button type="button" className={classes} {...rest}>{content}</button>;
  }

  return <Magnetic strength={0.25}>{element}</Magnetic>;
}
