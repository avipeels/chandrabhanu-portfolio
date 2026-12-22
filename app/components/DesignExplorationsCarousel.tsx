'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ExplorationSlide {
  title: string;
  challenge: string;
  approach: string;
  visual: 'malleshwaram' | 'puja' | 'coffee-table' | 'none';
}

const slides: readonly ExplorationSlide[] = [
  {
    title: 'Malleshwaram heritage walk - Poster Design',
    challenge:
      'The challenge was to bring yoga and a heritage walk together for Soulful Sthiram—creating a mindful experience that encourages people to slow down, notice their city, reconnect with cultural roots, and replenish their soul.',
    approach:
      'I designed the poster as a rich collage of walk experiences. Muted architectural and temple backdrops ground the piece in heritage, while vibrant cutouts—street-style lettering, local murals, offerings, and refreshments—capture the living energy of Malleshwaram alongside clear event and registration details.',
    visual: 'malleshwaram',
  },
  {
    title: 'Puja Unit - Furniture Design',
    challenge:
      'How might we design a domestic puja unit that brings visual harmony to an eclectic, multigenerational collection of deities while seamlessly adapting from quiet solo daily prayer to collective family rituals?',
    approach:
      'Conventional puja units assume a single deity and a solitary worshipper. In reality, Indian home shrines are living archives—housing diverse collections of inherited idols and pilgrimage memories—that shift from quiet daily prayer to collective family festivals. Therefore, breaking away from conventional single- or two-door shrines, the unit adopts an articulating four-door system that turns an enclosure itself into an adaptable spatial element.',
    visual: 'puja',
  },
  {
    title: 'Coffee Table Books - Graphic Design',
    challenge:
      "To transform ten years of architectural pedagogy, studio evolution, and student milestones into a tactile coffee table book that reads like an open invitation rather than a static archive—sparking curiosity and drawing prospective students, faculty, and industry peers into the school's ongoing story.",
    approach:
      'Instead of imposing external decoration, student drawings, models, and studio artifacts became the primary graphic elements—driving section dividers, rhythms, and visual structure. A clean grid, generous white space, and crisp typography keep the layout understated, ensuring the work itself remains the hero on every page.',
    visual: 'coffee-table',
  },
  {
    title: 'Global Alumni Meet - Graphic Design',
    challenge:
      "To transform ten years of architectural pedagogy, studio evolution, and student milestones into a tactile coffee table book that reads like an open invitation rather than a static archive—sparking curiosity and drawing prospective students, faculty, and industry peers into the school's ongoing story.",
    approach:
      'Instead of imposing external decoration, student drawings, models, and studio artifacts became the primary graphic elements—driving section dividers, rhythms, and visual structure. A clean grid, generous white space, and crisp typography keep the layout understated, ensuring the work itself remains the hero on every page.',
    visual: 'none',
  },
];

function ExplorationVisual({ visual }: { visual: ExplorationSlide['visual'] }) {
  if (visual === 'malleshwaram') {
    return (
      <div className="flex items-center justify-center">
        <Image
          src="/images/v3/carousel/page1/malleshwaram_heritage_walk.png"
          alt="Malleshwaram heritage walk poster"
          width={507}
          height={741}
          sizes="(max-width: 767px) min(78vw, 507px), 507px"
          className="h-auto w-[min(78vw,507px)] shadow-[0_5px_18px_rgba(0,0,0,0.18)]"
        />
      </div>
    );
  }

  if (visual === 'puja') {
    return (
      <div className="grid w-full grid-cols-[minmax(0,0.75fr)_minmax(0,1.7fr)] gap-3 sm:gap-4 lg:max-w-[480px] lg:justify-self-end">
        <div className="grid content-start gap-4">
          <div>
            <p className="mb-2 text-[13px] underline sm:text-sm">The Conventional Model</p>
            <Image src="/images/v3/carousel/page2/the_conventional_model.png" alt="Conventional puja unit model" width={168} height={141} className="mx-auto h-auto w-[78%]" />
            <ol className="mt-2 list-decimal space-y-1 pl-4 text-[9px] leading-[1.35] sm:text-[10px]">
              <li>Single Diety focus</li>
              <li>For the Solo Worshipper</li>
            </ol>
          </div>
          <div className="mt-[90px]">
            <p className="mb-2 text-[13px] underline sm:text-sm">Final Unit</p>
            <ol className="list-decimal space-y-1 pl-4 text-[9px] leading-[1.35] sm:text-[10px]">
              <li>Four-Door Articulation: Replaces the static cabinet front with four hinged panels that allow multiple open and semi-open arrangements depending on the occasion.</li>
              <li>Expanded Display Surfaces: Utilizes the inner faces of the four doors alongside the central box to provide generous, organized surfaces for accommodating multiple gods, goddesses, and inherited artifacts.</li>
            </ol>
          </div>
        </div>
        <div className="grid content-start gap-3">
          <div>
            <p className="mb-2 text-[13px] underline sm:text-sm">The Proposal - Four Door Bi-fold Architecture</p>
            <div className="grid grid-cols-[1.4fr_0.62fr] items-start gap-2">
              <Image src="/images/v3/carousel/page2/the_proposal_1.png" alt="Proposed four-door puja unit" width={247} height={235} className="h-auto w-full" />
              <div className="grid gap-2">
                <Image src="/images/v3/carousel/page2/the_proposal_2.png" alt="Puja unit proposal drawing" width={129} height={89} className="h-auto w-full" />
                <Image src="/images/v3/carousel/page2/the_proposal_3.png" alt="Puja unit proposal elevation" width={120} height={94} className="h-auto w-full" />
                <Image src="/images/v3/carousel/page2/the_proposal_4.png" alt="Puja unit proposal detail" width={149} height={96} className="h-auto w-full" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[174fr_213fr_98fr] items-start gap-3">
            <Image src="/images/v3/carousel/page2/the_final_unit_1.png" alt="Puja unit final detail" width={174} height={187} className="col-start-1 row-start-1 block h-auto w-full" />
            <Image src="/images/v3/carousel/page2/the_final_unit_2.png" alt="Puja unit final detail" width={213} height={89} className="col-start-2 row-start-1 block h-auto w-full" />
            <Image src="/images/v3/carousel/page2/the_final_unit_3.png" alt="Puja unit final detail" width={98} height={90} className="col-start-3 row-start-1 block h-auto w-full" />
            <Image src="/images/v3/carousel/page2/the_final_unit_4.png" alt="Puja unit final detail" width={174} height={140} className="col-start-1 row-start-2 block h-auto w-full" />
            <Image src="/images/v3/carousel/page2/the_final_unit_5.png" alt="Completed four-door puja unit" width={326} height={242} className="col-start-2 col-span-2 row-start-2 block h-auto w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (visual === 'coffee-table') {
    return (
      <div className="grid gap-3">
        <div className="grid grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] gap-3">
          <Image src="/images/v3/carousel/page3/coffee_table_1.png" alt="Coffee table book cover mockup" width={444} height={272} className="h-auto w-full" />
          <div className="grid gap-3">
            <Image src="/images/v3/carousel/page3/coffee_table_2.png" alt="Coffee table book cover variation" width={208} height={129} className="h-auto w-full" />
            <Image src="/images/v3/carousel/page3/coffee_table_3.png" alt="Coffee table book cover variation" width={207} height={132} className="h-auto w-full" />
          </div>
        </div>
        <Image src="/images/v3/carousel/page3/coffee_table_4.png" alt="Coffee table book interior spread" width={444} height={187} className="h-auto w-full" />
        <Image src="/images/v3/carousel/page3/coffee_table_5.png" alt="Coffee table book interior spread" width={444} height={187} className="h-auto w-full" />
      </div>
    );
  }

  return null;
}

export function DesignExplorationsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = slides[activeIndex];

  const showPreviousSlide = () => {
    setActiveIndex((index) => (index - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    setActiveIndex((index) => (index + 1) % slides.length);
  };

  return (
    <section aria-labelledby="design-explorations-title" className="border border-[#2e295c] bg-[#f8f6f4] px-5 py-14 text-[#151515] sm:px-10 lg:px-[7vw] lg:py-[68px]">
      <div className="mx-auto max-w-[1384px]">
        <h2 id="design-explorations-title" className="font-bree-serif text-[28px] leading-tight text-[#302a61] sm:text-4xl lg:text-[40px]">
          Other Design Explorations
        </h2>
        <p className="mt-5 text-base leading-7 sm:text-lg lg:text-xl">A collection of ideas, experiments and solutions across different design disciplines.</p>

        <div className="relative mt-14 sm:mt-16 lg:mt-[64px]">
          <article className="grid min-h-[980px] grid-cols-1 gap-10 overflow-hidden bg-white px-7 py-8 shadow-[0_5px_18px_rgba(0,0,0,0.14)] sm:min-h-[900px] sm:px-10 sm:py-9 lg:aspect-[1.6] lg:min-h-0 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-[54px] lg:px-[64px] lg:py-[36px]">
            <div className="flex flex-col">
              <h3 className="font-bree-serif text-[36px] leading-[42px] text-[#302a61] sm:text-[26px]">{slide.title}</h3>
              <div className="mt-10 space-y-8 sm:mt-11 lg:mt-[28px] lg:max-w-[620px] lg:pl-[32px] lg:space-y-8">
                <div>
                  <h4 className="text-xl text-[24px] text-[20px] leading-[26px] font-bold sm:text-[21px]">The Design Challenge</h4>
                  <p className="mt-3 text-base leading-[32px] sm:text-[17px]">{slide.challenge}</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[20px] leading-[26px] sm:text-[21px]">The Design Approach</h4>
                  <p className="mt-3 text-base leading-[32px] sm:text-[17px]">{slide.approach}</p>
                </div>
              </div>
            </div>
            <div className="flex items-start justify-center lg:py-2">
              <ExplorationVisual visual={slide.visual} />
            </div>
          </article>

          <button
            type="button"
            aria-label={`Show previous design exploration (currently ${activeIndex + 1} of ${slides.length})`}
            onClick={showPreviousSlide}
            className="absolute left-0 top-1/2 flex h-[88px] w-14 -translate-y-1/2 items-center justify-center rounded-l-2xl bg-white text-[#5a5685] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#302a61] sm:left-[-64px] sm:h-[124px] sm:w-16"
          >
            <span aria-hidden="true" className="block size-5 -rotate-[135deg] border-r-[4px] border-t-[4px] border-[#5a5685] sm:size-7" />
          </button>
          <button
            type="button"
            aria-label={`Show next design exploration (currently ${activeIndex + 1} of ${slides.length})`}
            onClick={showNextSlide}
            className="absolute right-0 top-1/2 flex h-[88px] w-14 -translate-y-1/2 items-center justify-center rounded-r-2xl bg-white text-[#5a5685] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#302a61] sm:right-[-64px] sm:h-[124px] sm:w-16"
          >
            <span aria-hidden="true" className="block size-5 rotate-45 border-r-[4px] border-t-[4px] border-[#5a5685] sm:size-7" />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">Showing design exploration {activeIndex + 1} of {slides.length}: {slide.title}</p>
      </div>
    </section>
  );
}
