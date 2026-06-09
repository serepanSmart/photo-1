import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';

import { App } from './App';
import { Home } from '@/features/home/Home';

const Pricing = lazy(() =>
  import('@/features/pricing/Pricing').then((m) => ({ default: m.Pricing }))
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'pricing',
        element: (
          <Suspense fallback={null}>
            <Pricing />
          </Suspense>
        ),
      },
    ],
  },
]);
