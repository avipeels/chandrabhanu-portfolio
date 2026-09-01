export interface CuratedProject {
  title: string;
  description: string;
  year: string;
  role: string;
  href: string;
  image: {
    src: string;
    alt: string;
    position?: string;
  };
  color: string;
}

interface MiscProject {
  title: string;
  href?: string;
  image: { src: string; alt: string };
}

export const curatedProjects: readonly CuratedProject[] = [
  {
    title: 'Nexa Cinemas',
    description: "A movie ticket booking app that redefines ticketing by addressing the real-world booking challenges of India’s vast cinema community.",
    year: '2025',
    role: 'UX Designer',
    href: '/work/movie-ticket-booking-app',
    image: {
      src: '/images/movieapp/movie_app_1.png',
      alt: 'Nexa Cinemas screens',
      position: '75.7% center',
    },
    color: '#b987c0',
  },
  {
    title: 'Google Maps - Redesign',
    description: 'Combining my love for the city and drawing maps, I undertook a conceptual redesign of Google Maps to discover how an industry-standard product could evolve.',
    year: '2026',
    role: 'UX Designer and Visual Designer',
    href: '/work/navigation-app-for-indian-cities',
    image: {
      src: '/images/indian_cities/ic_banner.png',
      alt: 'Conceptual Google Maps redesign',
      position: 'center',
    },
    color: '#afe2cd',
  },
  {
    title: 'Tokyo Anti - Library',
    description: 'An architectural competition entry that tries to merge the physical and digital experiences to redefine libraries in the digital era.',
    year: '2018',
    role: 'Architect and Conceptualisation',
    href: '/work/tokyo-anti-library',
    image: { src: '/images/tokyo-anti-library.png', alt: 'Tokyo Anti-Library architectural illustration', position: 'center' },
    color: '#f8bda6',
  },
  {
    title: 'ACTION! On the Nagar',
    description: 'A project that started from an elective and developed into a research paper that tries to explore the possibility of using board games as a means of designing cities.',
    year: '2016',
    role: 'Architect and Game designer',
    href: '/work/urban-simulation-board-game',
    image: { src: '/images/board_game/board_game_1.png', alt: 'Urban simulation board game', position: 'center' },
    color: '#eeebc2',
  },
  {
    title: 'Sankalp School',
    description: 'A close-to-heart project that taught me the true essence of designing for people, highlighting the quiet but profound ways design influences our lives.',
    year: '2018',
    role: 'Architect and Researcher',
    href: '/work/sankalp-school',
    image: { src: '/images/sankalp/sankalp_header_banner.png', alt: 'Sankalp School learning space', position: 'right center' },
    color: '#c8dded',
  },
];

export const miscProjects: readonly MiscProject[] = [
  { title: 'Drawings', href: '/work/drawings', image: { src: '/images/v2/graphic_design.png', alt: 'Architectural drawing' } },
  { title: 'Graphic Design', image: { src: '/images/v2/drawings.png', alt: 'Illustrated calendar artwork' } },
  { title: 'Anamorphic Illusions', image: { src: '/images/v2/anamorphic_illusions.png', alt: 'Anamorphic installation' } },
];

export const projectRoutes: readonly string[] = [
  ...curatedProjects.map((project) => project.href),
  ...miscProjects.flatMap((project) => (project.href ? [project.href] : [])),
];
