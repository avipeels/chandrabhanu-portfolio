import Image from 'next/image';
import Link from 'next/link';
import { CaseStudiesSection } from './components/CaseStudiesPage';
import { DesignExplorationsCarousel } from './components/DesignExplorationsCarousel';
import { PrimaryNavigation } from './components/PrimaryNavigation';
import { WhatIBelieveSection } from './components/WhatIBelieveSection';

export default function Homepage() {
  return (
    <main className="relative isolate overflow-hidden bg-white text-black">
      <section aria-label="Portfolio introduction">
        <div className="paper-background">
          <div className="relative aspect-[1728/378] min-h-28 w-full overflow-hidden sm:min-h-40 lg:min-h-0">
            <Image
              src="/images/v2/home-collage-top.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          <header className="flex w-full flex-col items-center justify-between gap-5 px-5 py-6 sm:flex-row sm:px-8 lg:min-h-[100px] lg:px-[5vw] lg:py-4">
            <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:gap-5">
              <Image src="/images/v2/chandra-identity-mark.png" alt="" width={56} height={56} className="size-11 shrink-0 sm:size-14" />
              <span className="text-xl font-bold tracking-[-0.03em] sm:text-2xl lg:text-[26px]">Chandra Bhanu</span>
            </Link>
            <PrimaryNavigation showHome={false} className="!mx-0 max-w-none gap-7 px-0 py-0 sm:ml-auto sm:gap-8 lg:gap-[84px] lg:py-0" />
          </header>
        </div>

        <div className="mx-auto grid w-full max-w-[1384px] grid-cols-1 items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] md:gap-10 lg:gap-[74px] lg:px-0 lg:pt-[76px] lg:pb-12">
          <Image
            src="/images/v3/Intro.png"
            alt="Designer by curiosity, architect by training, educator by experience, and UX designer by passion."
            width={594}
            height={588}
            priority
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1200px) 42vw, 573px"
            className="h-auto w-full shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
          />

          <div className="flex flex-col items-start">
            <h1 className="font-bree-serif text-[32px] leading-tight text-[#302a61] sm:text-4xl lg:text-[40px] lg:leading-[42px]">
              Hi, I am Chandra.
            </h1>

            <p className="font-montserrat mt-5 text-base leading-7 sm:text-lg sm:leading-8 lg:mt-[46px] lg:text-xl lg:leading-[42px]">
              I am a multidisciplinary designer who enjoys connecting ideas across disciplines to solve problems creatively. My background in architecture and education built my design foundation, but I transitioned to UX for a larger mission: <strong className="font-bold">IMPACT AT SCALE.</strong> I want to move beyond exclusive design to create accessible, human-centric solutions that empower everyone, not just the elite.
            </p>

            <a
              href="https://www.linkedin.com/in/chandrabhanu-dosapati"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#302a61] px-8 text-base font-semibold text-white transition-colors hover:bg-[#241f4b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#302a61] sm:mt-10 sm:w-auto sm:text-lg lg:mt-[60px] lg:min-h-[52px] lg:min-w-[220px]"
            >
              Get in Touch
            </a>
          </div>
        </div>

      </section>

      <CaseStudiesSection />

      <WhatIBelieveSection />

      <DesignExplorationsCarousel />

      <section
        aria-labelledby="bring-to-table-title"
        className="border-t border-[#302a61] bg-white px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14 lg:px-[7vw] lg:pb-16 lg:pt-[76px]"
      >
        <h2
          id="bring-to-table-title"
          className="font-bree-serif text-[28px] leading-tight text-[#302a61] sm:text-4xl lg:text-[40px]"
        >
          What I can bring to the table?
        </h2>
        <div className="relative mt-5 overflow-hidden sm:mt-7 lg:mt-8">
          <Image
            src="/images/v3/bring_to_table_1.png"
            alt="Ideas, strong research, a fresh perspective, architectural design, systems thinking, design thinking, user research, problem solving, perseverance, visual design, and user experience."
            width={1708}
            height={687}
            sizes="(max-width: 768px) calc(100vw - 40px), 96vw"
            className="h-auto w-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-white/55"
          />
        </div>
      </section>
    </main>
  );
}
