import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';

import { router } from './router';
import './styles/reset.css';
import './styles/variables.css';
import './styles/global.css';

// FOWT: set data-theme before first paint
try {
  const stored = localStorage.getItem('theme');
  document.documentElement.setAttribute(
    'data-theme',
    stored === 'light' ? 'light' : 'dark'
  );
} catch {
  document.documentElement.setAttribute('data-theme', 'dark');
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
