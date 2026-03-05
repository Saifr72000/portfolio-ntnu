import Navbar from './Navbar';
import Footer from './Footer';
import { ParticleNetwork, GridOverlay, CustomCursor } from '../Background';
import styles from './Layout.module.css';

export default function Layout({ children }) {
  return (
    <div className={styles.layout}>
      <ParticleNetwork />
      <GridOverlay />
      <CustomCursor />
      <Navbar />
      <main className={styles.main}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
