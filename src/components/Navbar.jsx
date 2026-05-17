import { useEffect, useState } from 'react';
import { Calendar, Menu } from 'lucide-react';
import { logo } from '../data/siteData.js';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#events', label: 'Events' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-shadow ${
        scrolled ? 'border-brand-blush/80 bg-brand-cream/95 shadow-sm backdrop-blur-md' : 'border-transparent bg-brand-cream/75 backdrop-blur-md'
      } border-b`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-burgundy" onClick={() => setOpen(false)}>
          <img src={logo.src} alt={logo.alt} className="h-10 w-auto sm:h-12" width={180} height={56} />
        </a>

        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-sm border-b-2 border-transparent px-2 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-black transition hover:border-brand-rose hover:text-brand-burgundy xl:px-4"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg bg-brand-burgundy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-card transition hover:bg-brand-burgundy-dark sm:inline-flex"
          >
            <Calendar className="h-4 w-4 shrink-0 opacity-90" strokeWidth={2} aria-hidden />
            Book us
          </a>
          <button
            type="button"
            className="inline-flex rounded-full border border-brand-burgundy/15 bg-white/80 p-2.5 text-brand-burgundy lg:hidden"
            aria-expanded={open}
            aria-controls="nav-mobile"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <Menu className="h-5 w-5" strokeWidth={2} aria-hidden />
          </button>
        </div>
      </div>

      <div
        id="nav-mobile"
        className={`border-brand-blush/70 border-t bg-brand-cream/98 lg:hidden ${open ? 'block' : 'hidden'}`}
      >
        <ul className="mx-auto max-w-7xl space-y-1 px-4 py-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-burgundy hover:bg-brand-blush"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 rounded-full bg-brand-burgundy py-3 text-sm font-bold uppercase tracking-wider text-white"
              onClick={() => setOpen(false)}
            >
              <Calendar className="h-4 w-4" aria-hidden />
              Book us
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
