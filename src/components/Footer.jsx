import { Instagram } from 'lucide-react';
import { business, logo } from '../data/siteData.js';

function CornerRose({ className, mirror }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      aria-hidden
      style={mirror ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        strokeLinecap="round"
        d="M50 88C35 68 18 48 18 28c0-12 10-22 22-22s22 10 22 22c0 20-17 40-32 60v6M50 12v20M38 28c6-10 16-14 20-22m8 22c6-10 16-14 20-22"
      />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-blush text-brand-burgundy">
      <CornerRose className="pointer-events-none absolute -bottom-2 -left-2 h-32 w-32 text-brand-burgundy/15 sm:h-40 sm:w-40" />
      <CornerRose
        className="pointer-events-none absolute -bottom-2 -right-2 h-32 w-32 text-brand-burgundy/15 sm:h-40 sm:w-40"
        mirror
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col items-center gap-8 border-b border-brand-burgundy/10 pb-10 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="max-w-xs">
            <img src={logo.src} alt={logo.alt} className="mx-auto h-16 w-auto sm:mx-0 sm:h-20" width={200} height={80} />
            <p className="mt-3 text-sm leading-relaxed text-brand-muted">{business.tagline}</p>
          </div>

          <nav aria-label="Social">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-burgundy/80">Follow along</p>
            <ul className="mt-4 flex justify-center gap-4 sm:justify-start">
              <li>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-burgundy/15 bg-white/60 px-4 py-2 text-sm font-semibold transition hover:bg-white"
                >
                  <Instagram className="h-4 w-4" aria-hidden />
                  {business.instagramHandle}
                </a>
              </li>
            </ul>
          </nav>

          <div className="text-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-burgundy/80">Contact</p>
            <p className="mt-3">
              <a href={business.phoneHref} className="font-medium hover:underline">
                {business.phoneDisplay}
              </a>
            </p>
            <p className="mt-1">
              <a href={`mailto:${business.email}`} className="font-medium hover:underline">
                {business.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="bg-brand-burgundy py-4 text-center text-xs text-white sm:text-sm">
        © {year} {business.name}. All rights reserved.
      </div>
    </footer>
  );
}
