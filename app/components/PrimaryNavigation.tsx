import Link from 'next/link';

interface PrimaryNavigationProps {
  className?: string;
  showHome?: boolean;
}

export function PrimaryNavigation({ className, showHome = true }: PrimaryNavigationProps) {
  return (
    <nav aria-label="Primary navigation" className={`mx-auto flex max-w-[1566px] justify-end gap-12 px-5 py-6 font-montserrat text-base font-semibold leading-none tracking-[-0.02em] sm:px-8 lg:gap-[84px] lg:py-7 ${className ?? ''}`}>
      {showHome && <Link href="/" className="transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">Home</Link>}
      <Link href="/projects" className="transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">Work</Link>
      <Link href="/about#teaching" className="transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">Teaching</Link>
      <Link href="/about" className="transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">About</Link>
    </nav>
  );
}
