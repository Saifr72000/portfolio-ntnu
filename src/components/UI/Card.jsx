import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Badge from './Badge';
import styles from './Card.module.css';

export default function Card({ project }) {
  const categoryVariant =
    project.category === 'iot'
      ? 'iot'
      : project.category === 'b2b'
        ? 'b2b'
        : 'research';

  return (
    <motion.article 
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <Link to={`/project/${project.id}`} className={styles.cardLink}>
        <div className={styles.accentBar} />
        <div className={styles.content}>
          <div className={styles.header}>
            <Badge variant={categoryVariant}>
              {project.category}
            </Badge>
            <span className={styles.year}>{project.year}</span>
          </div>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.description}>{project.description}</p>
          <div className={styles.techStack}>
            {project.tech.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="tech">{tech}</Badge>
            ))}
            {project.tech.length > 4 && (
              <span className={styles.moreCount}>+{project.tech.length - 4}</span>
            )}
          </div>
        </div>
        <div className={styles.arrow}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </Link>
    </motion.article>
  );
}
