import type { Metadata } from 'next';
import CaseStudiesPage from '../components/CaseStudiesPage';
import { createPageMetadata } from '../seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Case Studies | Chandra Bhanu',
  description: 'Case studies in UX, visual design, architecture, and game design by Chandra Bhanu.',
  path: '/projects',
});

export default function ProjectsRoute() {
  return <CaseStudiesPage />;
}
