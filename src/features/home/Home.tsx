import { lazy, Suspense } from 'react';

import { Hero } from '@/features/hero/Hero';

const About = lazy(() =>
  import('@/features/about/About').then((m) => ({ default: m.About }))
);
const Gallery = lazy(() =>
  import('@/features/gallery/Gallery').then((m) => ({ default: m.Gallery }))
);
const Contact = lazy(() =>
  import('@/features/contact/Contact').then((m) => ({ default: m.Contact }))
);

export const Home = (): React.JSX.Element => (
  <>
    <Hero />
    <Suspense fallback={null}>
      <About />
      <Gallery />
      <Contact />
    </Suspense>
  </>
);
