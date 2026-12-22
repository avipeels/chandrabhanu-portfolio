import Image from 'next/image';

const beliefs = [
  {
    src: '/images/v3/connect.png',
    alt: '1. Connect: Bridging the physical and digital experiences',
  },
  {
    src: '/images/v3/translate.png',
    alt: '2. Translate: Architecture as a foundation for developing intuitive digital experiences',
  },
  {
    src: '/images/v3/empathise.png',
    alt: '3. Empathise: User comes first and rest all follows',
  },
] as const;

export function WhatIBelieveSection() {
  return (
    <section
      aria-labelledby="what-i-believe-title"
      className="border-t border-[#302a61] bg-white px-5 py-10 text-[#302a61] sm:px-8 sm:py-14 lg:px-[7vw] lg:py-[58px]"
    >
      <div className="mx-auto max-w-[1384px]">
        <h2 id="what-i-believe-title" className="font-bree-serif text-3xl sm:text-4xl">
          What I believe in?
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-7 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[52px]">
          {beliefs.map((belief) => (
            <li key={belief.src}>
              <Image
                src={belief.src}
                alt={belief.alt}
                width={425}
                height={289}
                sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc((100vw - 76px) / 2), 30vw"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
