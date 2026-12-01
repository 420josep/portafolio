import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

import { RootLayout } from '@/layouts/RootLayout';

/* Route-level lazy loading: the skills page and its calculation engine are not
   downloaded until someone visits it. */
const HomePage = lazy(() => import('@/pages/HomePage'));
const SkillsPage = lazy(() => import('@/pages/SkillsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="skills" element={<SkillsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
