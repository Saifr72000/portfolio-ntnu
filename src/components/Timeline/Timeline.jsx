import { motion } from 'framer-motion';
import { Badge } from '../UI';
import styles from './Timeline.module.css';

export default function Timeline({ items }) {
  return (
    <div className={styles.timeline}>
      <div className={styles.line} />
      {items.map((item, index) => (
        <motion.div
          key={item.step}
          className={styles.item}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div className={styles.marker}>
            <div className={styles.diamond} />
            <span className={styles.stepNumber}>{String(item.step).padStart(2, '0')}</span>
          </div>
          <div className={styles.content}>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
            <div className={styles.chips}>
              {item.chips.map((chip) => (
                <Badge key={chip} variant="tech">{chip}</Badge>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
