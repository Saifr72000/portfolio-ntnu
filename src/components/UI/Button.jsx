import { Link } from 'react-router-dom';
import styles from './Button.module.css';

export default function Button({ 
  children, 
  to, 
  href, 
  variant = 'primary', 
  size = 'medium',
  onClick,
  className = '',
  ...props 
}) {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
