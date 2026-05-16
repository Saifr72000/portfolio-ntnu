import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge, Button, ImageLightbox } from '../components/UI';
import { Timeline } from '../components/Timeline';
import { projects } from '../data/projects';
import { projectAssets } from '../data/projectAssets';
import styles from './ProjectPage.module.css';

export default function ProjectPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className={styles.notFound}>
        <h1>Project Not Found</h1>
        <Button to="/">Back to Home</Button>
      </div>
    );
  }

  const categoryVariant =
    project.category === 'iot'
      ? 'iot'
      : project.category === 'b2b'
        ? 'b2b'
        : 'research';

  const assets = projectAssets[project.id];
  const galleryImages = assets?.gallery ?? [];
  const galleryAlts = assets?.galleryAlts ?? [];
  const [lightboxImage, setLightboxImage] = useState(null);
  const [lightboxAlt, setLightboxAlt] = useState('');

  const openLightbox = (src, alt) => {
    setLightboxImage(src);
    setLightboxAlt(alt);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    setLightboxAlt('');
  };

  return (
    <article className={styles.page}>
      <div className={styles.container}>
        <motion.div
          className={styles.backLink}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link to="/#projects" className={styles.back}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>All Projects</span>
          </Link>
        </motion.div>

        <header className={styles.header}>
          <motion.div
            className={styles.meta}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant={categoryVariant}>{project.category}</Badge>
            <span className={styles.year}>{project.year}</span>
          </motion.div>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {project.title}
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {project.subtitle}
          </motion.p>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {project.description}
          </motion.p>

          <motion.div
            className={styles.techStack}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            {project.tech.map((tech) => (
              <Badge key={tech} variant="tech">{tech}</Badge>
            ))}
          </motion.div>
        </header>

        <motion.div
          className={styles.heroImage}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {assets?.hero ? (
            <img
              src={assets.hero}
              alt={assets.heroAlt ?? `${project.title} overview`}
              className={styles.heroImg}
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <span className={styles.placeholderText}>Project Screenshot / Hero Image</span>
            </div>
          )}
        </motion.div>

        <motion.div
          className={styles.statsRow}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          {Object.entries(project.stats).map(([key, value]) => (
            <div key={key} className={styles.stat}>
              <span className={styles.statValue}>{value}</span>
              <span className={styles.statLabel}>{key}</span>
            </div>
          ))}
        </motion.div>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-eyebrow">
              <span>Process</span>
            </div>
            <h2 className={styles.sectionTitle}>Development Journey</h2>
            <p className={styles.sectionDescription}>
              A step-by-step breakdown of how this project was built from concept to completion.
            </p>
          </motion.div>

          <Timeline items={project.timeline} />
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-eyebrow">
              <span>Impact</span>
            </div>
            <h2 className={styles.sectionTitle}>Results</h2>
          </motion.div>

          <div className={styles.resultsGrid}>
            <motion.div
              className={styles.resultsCard}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              <h3 className={styles.resultsLabel}>My Contributions</h3>
              <ul className={styles.resultsList}>
                {project.contributions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className={styles.resultsCard}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className={styles.resultsLabel}>Outcomes</h3>
              <ul className={styles.resultsList}>
                {project.outcomes.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-eyebrow">
              <span>Gallery</span>
            </div>
            <h2 className={styles.sectionTitle}>Screenshots</h2>
          </motion.div>

          <div className={styles.gallery}>
            {galleryImages.length > 0
              ? galleryImages.map((src, index) => (
                  <motion.div
                    key={index}
                    className={styles.galleryItem}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <button
                      type="button"
                      className={styles.galleryTrigger}
                      onClick={() =>
                        openLightbox(
                          src,
                          galleryAlts[index] ?? `${project.title} screenshot ${index + 1}`,
                        )
                      }
                      aria-label={`View ${galleryAlts[index] ?? `screenshot ${index + 1}`} full size`}
                    >
                      <img
                        src={src}
                        alt={galleryAlts[index] ?? `${project.title} screenshot ${index + 1}`}
                        className={styles.galleryImg}
                      />
                    </button>
                  </motion.div>
                ))
              : [1, 2, 3].map((num) => (
                  <motion.div
                    key={num}
                    className={styles.galleryItem}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: num * 0.1 }}
                  >
                    <div className={styles.galleryPlaceholder}>
                      <span className={styles.placeholderText}>Screenshot {num}</span>
                    </div>
                  </motion.div>
                ))}
          </div>
        </section>

        <motion.div
          className={styles.navigation}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <Button to="/#projects" variant="secondary" size="large">
            View All Projects
          </Button>
        </motion.div>
      </div>

      <ImageLightbox
        image={lightboxImage}
        alt={lightboxAlt}
        onClose={closeLightbox}
      />
    </article>
  );
}
