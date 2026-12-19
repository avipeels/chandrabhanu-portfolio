import Image from 'next/image';
import Link from 'next/link';

interface CaseStudy {
  title: string;
  year: string;
  description: string;
  discipline: string;
  image: { src: string; alt: string; position?: string };
  href?: string;
}

const caseStudies: readonly CaseStudy[] = [
  {
    title: 'DESIGN TASK - ENTERPRISE BOT',
    year: '2026',
    description: 'An agent configuration page that allows teams to build AI agents that interact with customers across different channels.',
    discipline: 'UI Design - AI Agent Configuration',
    image: { src: '/images/movieapp/movie_app_1.png', alt: 'Enterprise bot interface concept' },
  },
  {
    title: 'NEXA CINEMAS',
    year: '2025',
    description: 'India has the largest number of people going to the cinemas even in the era of OTT, therefore, the goal is to create an app that helps users book movie tickets quickly and easily.',
    discipline: 'UX Design - Product Design',
    image: { src: '/images/movieapp/movie_app_1.png', alt: 'Nexa Cinemas movie booking screens' },
    href: '/work/movie-ticket-booking-app',
  },
  {
    title: 'UDGAM BANK',
    year: '2025',
    description: 'Banking can be very stressful and very intimidating experience, therefore, the goal is to create a responsive web app, that helps user perform various banking tasks without any hesitation and confidently.',
    discipline: 'UX Design - Product Design',
    image: { src: '/images/sankalp/sankalp_header_banner.png', alt: 'Udgam Bank product concept' },
  },
  {
    title: 'NAVIGATION APP',
    year: '2025',
    description: 'How can Google Maps be improved for Indian Cities?',
    discipline: 'UX Design - Visual Design',
    image: { src: '/images/sankalp/sankalp_header_banner.png', alt: 'Google Maps redesign illustration' },
    href: '/work/navigation-app-for-indian-cities',
  },
  {
    title: 'ACTION! ON THE CITY',
    year: '2023',
    description: 'A role-playing board game that mimics the various actions, negotiations and impact of all these on our cities.',
    discipline: 'Game Design - Urban Design - Systems Thinking',
    image: { src: '/images/board_game/board_game_1.png', alt: 'Action on the City board game' },
    href: '/work/urban-simulation-board-game',
  },
  {
    title: 'SANKALP SCHOOL',
    year: '2018',
    description: 'An inclusive architectural design and conversation project, driven by extensive user research to create safe, comforting and homely spaces for children with ASD and SLD.',
    discipline: 'Architecture Design - HCD',
    image: { src: '/images/sankalp/sankalp_header_banner.png', alt: 'Sankalp School learning space' },
    href: '/work/sankalp-school',
  },
  {
    title: 'TOKYO ANTI-LIBRARY',
    year: '2018',
    description: 'A vision for the 21st-century public library in Tokyo, reimagining the future of libraries through a playful approach that seamlessly integrates physical and digital experiences to establish a global architectural benchmark.',
    discipline: 'Speculative Design',
    image: { src: '/images/tokyo-anti-library.png', alt: 'Tokyo Anti-Library architectural illustration' },
    href: '/work/tokyo-anti-library',
  },
];

function CaseStudyTile({ study }: { study: CaseStudy }) {
  const tile = (
    <div className="group relative min-h-[280px] overflow-hidden rounded-[7px] bg-[#302a61] text-white focus-within:ring-2 focus-within:ring-[#302a61] focus-within:ring-offset-4 sm:min-h-[300px] lg:min-h-[320px]">
      <Image
        src={study.image.src}
        alt={study.image.alt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 45vw, 30vw"
        className="object-cover transition duration-300 group-hover:scale-[1.03] group-hover:opacity-0 group-focus-within:opacity-0"
        style={{ objectPosition: study.image.position }}
      />
      <div className="absolute inset-0 bg-[#302a61]/65 transition-opacity duration-300 group-hover:bg-[#302a61] group-focus-within:bg-[#302a61]" />
      <div className="absolute inset-0 z-10 flex flex-col p-5 sm:p-6">
        <h2 className="font-bree-serif text-base leading-tight sm:text-lg">{study.title}</h2>
        <div className="mt-4 flex flex-1 flex-col justify-between text-[12px] leading-[1.45] sm:text-[13px]">
          <p className="max-w-[30ch] text-base leading-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">{study.description}</p>
          <p className="text-sm leading-relaxed sm:text-[15px]">{study.discipline}</p>
        </div>
      </div>
    </div>
  );

  return (
    <li>
      <p className="mb-1 text-[11px] text-[#242424] sm:text-xs">{study.year}</p>
      {study.href ? <Link href={study.href} aria-label={`View ${study.title} case study`} className="block">{tile}</Link> : tile}
    </li>
  );
}

export function CaseStudiesSection() {
  return (
    <section aria-labelledby="case-studies-title" className="bg-[#f8f6f4] px-5 py-8 text-[#302a61] sm:px-8 sm:py-12 lg:px-[7vw] lg:py-7">
      <div className="mx-auto max-w-[1384px]">
        <h2 id="case-studies-title" className="font-bree-serif text-3xl sm:text-4xl">Case Studies</h2>
        <ul className="mt-12 grid grid-cols-1 gap-x-[52px] gap-y-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-y-10">
          {caseStudies.map((study) => <CaseStudyTile key={study.title} study={study} />)}
        </ul>
      </div>
    </section>
  );
}

export default function CaseStudiesPage() {
  return (
    <main className="min-h-full flex-1">
      <CaseStudiesSection />
    </main>
  );
}
