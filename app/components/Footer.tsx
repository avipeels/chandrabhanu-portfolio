import Image from 'next/image';
import Link from 'next/link';

const navigationLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Work' },
  { href: '/about#teaching', label: 'Teaching' },
  { href: '/about', label: 'About' },
] as const;

const contactLinks = [
  {
    href: 'mailto:d.chandrabhanu@gmail.com',
    label: 'd.chandrabhanu@gmail.com',
    mark: 'email',
  },
  {
    href: 'https://www.linkedin.com/in/chandrabhanu-dosapati',
    label: 'www.linkedin.com/in/chandrabhanu-dosapati',
    mark: 'in',
  },
  {
    href: 'https://www.behance.net/chandrabhanu3',
    label: 'https://www.behance.net/chandrabhanu3',
    mark: 'Bē',
  },
] as const;

export default function Footer() {
  return (
    <footer className="paper-background relative isolate w-full overflow-hidden text-black shadow-[0_-8px_24px_rgba(0,0,0,0.12)]">
      <div className="mx-auto w-full max-w-[1300px] px-5 pt-8 sm:px-8 sm:pt-10 lg:px-0 lg:pt-[58px]">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="flex w-fit items-center gap-3 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:gap-4"
          >
            <Image
              src="/images/v2/chandra-identity-mark.png"
              alt=""
              width={72}
              height={72}
              className="size-12 shrink-0 sm:size-14"
            />
            <span className="text-2xl font-bold tracking-[-0.03em] sm:text-[30px]">
              Chandra Bhanu
            </span>
          </Link>

          <a
            href="https://www.linkedin.com/in/chandrabhanu-dosapati"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#302a61] px-8 text-base font-semibold text-white transition-colors hover:bg-[#241f4b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#302a61] sm:min-w-[220px] sm:text-lg"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-7 border-t border-black/15 sm:mt-9" />

        <div className="grid grid-cols-1 gap-8 py-8 sm:grid-cols-2 sm:gap-10 sm:py-10 lg:py-[46px]">
          <nav aria-label="Footer navigation">
            <h2 className="text-base font-bold uppercase">Navigation</h2>
            <ul className="mt-5 space-y-2 text-base sm:mt-7">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:text-right">
            <h2 className="text-base font-bold uppercase">Know More About Me</h2>
            <ul className="mt-5 space-y-3 sm:mt-7">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex max-w-full items-center gap-3 text-left transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:text-right"
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                  >
                    <span className="whitespace-nowrap text-[clamp(0.65rem,1.1vw,1rem)]">{link.label}</span>
                    {link.mark === 'email' ? (
                      <Image
                        src="/images/v2/footer/gmail-icon.png"
                        alt=""
                        width={28}
                        height={28}
                        className="size-7 shrink-0 object-contain"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`flex size-6 shrink-0 items-center justify-center rounded-[4px] bg-[#777] font-bold leading-none text-white ${link.mark === 'in' ? 'text-sm' : 'text-[11px]'}`}
                      >
                        {link.mark}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative aspect-[2592/567] w-full min-h-[150px] overflow-hidden sm:min-h-[220px]">
        <Image
          src="/images/v2/home-collage-bottom.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>
    </footer>
  );
}
