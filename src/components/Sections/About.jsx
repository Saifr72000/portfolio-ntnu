import { motion } from 'framer-motion';
import { personalInfo } from '../../data/projects';
import profileImage from '../../assets/profile/Profile Image -1.png';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">
            <span>About</span>
          </div>
          <h2 className="section-title">Who I Am</h2>
        </motion.div>

        <div className={styles.content}>
          <motion.div
            className={styles.bio}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p>{personalInfo.bio}</p>
          </motion.div>

          <motion.div
            className={styles.imageWrapper}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src={profileImage}
              alt={`${personalInfo.name} portrait`}
              className={styles.profileImage}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
