import { Calendar, Wine } from 'lucide-react';
import { hero, logo } from '../data/siteData.js';

function RoseAccent({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden>
      <circle cx="40" cy="40" r="36" className="stroke-brand-blush" strokeWidth="1" opacity="0.5" />
      <path
        className="stroke-brand-rose/40"
        strokeLinecap="round"
        strokeWidth="1.2"
        d="M40 56c-8-10-18-22-18-34 0-8 6-14 14-14s14 6 14 14c0 12-10 24-18 34v4M40 20v12m-8-4c4-6 10-8 12-12m4 12c4-6 10-8 12-12"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative scroll-mt-28 overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-blush via-brand-cream to-brand-cream"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand-blush blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-rose-100/60 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className="relative">
          <RoseAccent className="pointer-events-none absolute -left-8 -top-6 h-28 w-28 opacity-80 sm:h-36 sm:w-36" />

          <div className="relative mx-auto flex max-w-md flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
            <div className="relative mb-6 w-full max-w-sm">
              <div
                className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-rose-100/80 to-brand-blush blur-xl"
                aria-hidden
              />
              <img
                src={logo.src}
                alt=""
                className="relative z-10 mx-auto w-full max-w-[280px] object-contain lg:mx-0"
                width={560}
                height={280}
                decoding="async"
              />
              <span className="sr-only">Splash of Roses</span>
            </div>

            <h1 className="font-display text-3xl font-bold uppercase leading-[1.1] tracking-[0.06em] text-brand-burgundy sm:text-4xl lg:text-5xl">
              Bold drinks.{' '}
              <span className="mt-1 block bg-gradient-to-r from-brand-burgundy to-brand-rose bg-clip-text text-transparent">
                Beautiful moments.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-brand-muted">{hero.subtext}</p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-burgundy px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-burgundy-dark"
              >
                <Wine className="h-5 w-5" strokeWidth={2} aria-hidden />
                View menu
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-brand-burgundy bg-white/90 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-brand-burgundy shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-blush"
              >
                <Calendar className="h-5 w-5" strokeWidth={2} aria-hidden />
                Book an event
              </a>
            </div>
          </div>
        </div>

        <div className="relative lg:justify-self-end">
          <div
            className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand-blush via-rose-50/50 to-transparent blur-2xl"
            aria-hidden
          />
          <figure className="relative overflow-hidden rounded-3xl border border-white/80 bg-white shadow-soft ring-1 ring-brand-blush">
            <img
              src={hero.imageUrl}
              alt="Splash of Roses mobile drink trailer decorated with florals"
              className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.02] sm:aspect-[5/4] lg:aspect-auto lg:min-h-[420px]"
              width={1200}
              height={960}
              fetchPriority="high"
            />
            <figcaption className="sr-only">Event-ready drink cart with floral styling</figcaption>
          </figure>
          <p className="mt-4 text-center text-sm font-medium text-brand-muted lg:text-right">
            good drinks · good vibes
          </p>
        </div>
      </div>
    </section>
  );
}
