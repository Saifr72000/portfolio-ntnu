import { motion } from 'framer-motion';
import { Card } from '../UI';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">
            <span>Work</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className={styles.description}>
            A selection of projects showcasing full-stack development, IoT systems, and end-to-end product building.
          </p>
        </motion.div>

        <div className={styles.list}>
          {projects.map((project) => (
            <Card key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
