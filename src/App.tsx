import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

import { RootLayout } from '@/layouts/RootLayout';

/* Route-level lazy loading: the skills page and its calculation engine are not
   downloaded until someone visits it. */
const HomePage = lazy(() => import('@/pages/HomePage'));
const SkillsPage = lazy(() => import('@/pages/SkillsPage'));
const CompanyPage = lazy(() => import('@/pages/CompanyPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

/**
 * The route tree, kept apart from the router so the tests can mount the real
 * pages inside a memory router. There is one definition, not two.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="skills" element={<SkillsPage />} />
        <Route path="work/:slug" element={<CompanyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
}
