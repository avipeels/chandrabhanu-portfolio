import type { Metadata } from 'next';
import CuratedProjectsPage from '../components/CuratedProjectsPage';
import { createPageMetadata } from '../seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Curated Projects | Chandra Bhanu',
  description: 'A selection of UX, visual design, architecture, and game design projects by Chandra Bhanu.',
  path: '/projects',
});

export default function ProjectsRoute() {
  return <CuratedProjectsPage />;
}
