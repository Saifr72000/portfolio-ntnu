import { motion } from 'framer-motion';
import { Button } from '../UI';
import { personalInfo } from '../../data/projects';
import styles from './Hero.module.css';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className={styles.eyebrow} variants={itemVariants}>
            <span>{personalInfo.location}</span>
          </motion.div>

          <motion.h1 className={styles.title} variants={itemVariants}>
            {personalInfo.name}
          </motion.h1>

          <motion.p className={styles.subtitle} variants={itemVariants}>
            {personalInfo.title}
          </motion.p>

          <motion.p className={styles.tagline} variants={itemVariants}>
            {personalInfo.tagline}
          </motion.p>

          <motion.div className={styles.actions} variants={itemVariants}>
            <Button to="/#projects" variant="accent" size="large">
              View Projects
            </Button>
            <Button href="mailto:contact@saifrana.dev" variant="secondary" size="large">
              Get in Touch
            </Button>
          </motion.div>

          <motion.div className={styles.stats} variants={itemVariants}>
            {personalInfo.stats.map((stat, index) => (
              <div key={index} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className={styles.scrollIndicator}>
        <motion.div
          className={styles.scrollLine}
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
