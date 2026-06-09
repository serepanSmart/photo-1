import { lazy, Suspense } from 'react';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/features/hero/Hero';
import { ScrollToTop } from '@/components/ui';
import styles from './App.module.css';

const About = lazy(() =>
  import('@/features/about/About').then((m) => ({ default: m.About }))
);
const Gallery = lazy(() =>
  import('@/features/gallery/Gallery').then((m) => ({ default: m.Gallery }))
);
const Contact = lazy(() =>
  import('@/features/contact/Contact').then((m) => ({ default: m.Contact }))
);

export const App = (): React.JSX.Element => (
  <div className={styles.app}>
    <Header />
    <main className={styles.main}>
      <Hero />
      <Suspense fallback={null}>
        <About />
        <Gallery />
        <Contact />
      </Suspense>
    </main>
    <Footer />
    <ScrollToTop />
  </div>
);
