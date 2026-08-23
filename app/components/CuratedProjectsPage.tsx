import Image from 'next/image';
import Link from 'next/link';
import { curatedProjects, miscProjects, type CuratedProject } from './curated-projects-data';
import { PrimaryNavigation } from './PrimaryNavigation';

function SectionTitle({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <div>
      <h1 id={id} className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl lg:text-[40px]">{children}</h1>
      <span aria-hidden="true" className="mt-3 block h-1 w-12 bg-black sm:mt-4 sm:w-[119px]" />
    </div>
  );
}

function CropMarks() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      <span className="absolute -left-6 -right-6 top-0 border-t border-black" />
      <span className="absolute left-0 -top-6 h-12 border-l border-black" />
      <span className="absolute right-0 -top-6 h-12 border-l border-black" />
      <span className="absolute -left-6 -right-6 bottom-0 border-t border-black" />
      <span className="absolute bottom-0 left-0 h-12 translate-y-6 border-l border-black" />
      <span className="absolute bottom-0 right-0 h-12 translate-y-6 border-l border-black" />
    </div>
  );
}

function FeaturedProject({ project, priority }: { project: CuratedProject; priority?: boolean }) {
  return (
    <article className="relative border border-black bg-white">
      <CropMarks />
      <Link href={project.href} className="group grid overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-black 2xl:grid-cols-[minmax(0,743fr)_minmax(0,498fr)]">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-video 2xl:aspect-auto">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            priority={priority}
            sizes="(max-width: 1023px) 100vw, 743px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
            style={{ objectPosition: project.image.position }}
          />
        </div>
        <div className="flex flex-col p-7 sm:p-10 2xl:p-[58px]" style={{ backgroundColor: project.color }}>
          <h2 className="text-2xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-3xl 2xl:text-[32px]">{project.title}</h2>
          <span aria-hidden="true" className="mt-5 h-1.5 w-20 bg-black 2xl:mt-6 2xl:h-1 2xl:w-[88px]" />
          <p className="mt-7 text-base leading-7 sm:text-lg sm:leading-8 2xl:mt-6 2xl:text-[20px] 2xl:leading-[1.6]">{project.description}</p>
          <dl className="mt-auto grid grid-cols-[minmax(80px,0.55fr)_minmax(0,1fr)] gap-x-6 pt-8 text-base sm:text-lg 2xl:pt-6 2xl:text-[20px]">
            <div><dt className="font-bold">Year</dt><dd className="mt-1 font-handwriting text-xl 2xl:text-[20px]">{project.year}</dd></div>
            <div><dt className="font-bold">Role</dt><dd className="mt-1 font-handwriting text-xl leading-snug 2xl:text-[20px]">{project.role}</dd></div>
          </dl>
        </div>
      </Link>
    </article>
  );
}

function MiscProjectCard({ project }: { project: (typeof miscProjects)[number] }) {
  const image = (
    <Image
      src={project.image.src}
      alt={project.image.alt}
      width={448}
      height={464}
      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
      className="block h-auto w-full"
    />
  );

  return (
    <li className="relative bg-white">
      <CropMarks />
      {project.href ? <Link href={project.href} className="block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-black">{image}</Link> : image}
    </li>
  );
}

export default function CuratedProjectsPage() {
  return (
    <main className="paper-background relative isolate flex-1 text-black">
      <header className="mx-auto flex w-full max-w-[1566px] items-center justify-between gap-6 px-5 py-7 sm:px-8 lg:py-9">
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:gap-5">
          <Image src="/images/v2/chandra-identity-mark.png" alt="" width={72} height={72} className="size-11 sm:size-14 lg:size-[72px]" />
          <span className="text-xl font-bold tracking-[-0.03em] sm:text-2xl lg:text-[32px]">Chandra Bhanu</span>
        </Link>
        <PrimaryNavigation className="mx-0 max-w-none shrink-0 px-0 py-0 lg:absolute lg:right-8 lg:top-9 lg:py-0" />
      </header>

      <section aria-labelledby="curated-projects-title" className="mx-auto max-w-[1408px] px-5 pb-20 pt-8 sm:px-8 sm:pt-12 lg:max-w-none lg:px-[45px] lg:pb-[180px] lg:pt-[105px]">
        <SectionTitle id="curated-projects-title">Curated Projects</SectionTitle>
        <div className="mx-auto mt-12 space-y-10 sm:mt-16 sm:space-y-14 lg:mt-[132px] lg:space-y-[128px]">
          {curatedProjects.map((project, index) => <FeaturedProject key={project.title} project={project} priority={index === 0} />)}
        </div>
      </section>

      <section aria-labelledby="out-of-the-blue-title" className="px-5 pb-20 sm:px-8 lg:px-[60px] lg:pb-40">
        <div>
          <h2 id="out-of-the-blue-title" className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl lg:text-[40px]">Out of the Blue</h2>
          <span aria-hidden="true" className="mt-3 block h-1 w-12 bg-black sm:mt-4 sm:w-[119px]" />
        </div>
        <ul className="mt-12 grid gap-10 sm:gap-14 2xl:mt-[88px] 2xl:grid-cols-3 2xl:gap-[144px]">
          {miscProjects.map((project) => <MiscProjectCard key={project.title} project={project} />)}
        </ul>
      </section>

    </main>
  );
}
