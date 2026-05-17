import { Calendar, ShoppingBag } from 'lucide-react';
import { hero, logo } from '../data/siteData.js';

export function Hero() {
  return (
    <section id="home" className="relative scroll-mt-28 overflow-hidden bg-[#fff3f1] pt-16 sm:pt-20">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,.92),transparent_28%),linear-gradient(90deg,rgba(255,247,246,.96)_0%,rgba(255,244,243,.86)_42%,rgba(255,238,236,.38)_100%)]"
        aria-hidden
      />

      <div className="relative mx-auto grid min-h-[380px] max-w-7xl grid-cols-[0.94fr_1.06fr] items-center gap-0 px-4 py-7 sm:min-h-[500px] sm:px-6 sm:py-10 lg:min-h-[610px] lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="relative z-20 flex max-w-xl flex-col items-center text-center">
          <img
            src={logo.src}
            alt={logo.alt}
            className="relative z-10 w-full max-w-[180px] object-contain drop-shadow-sm min-[430px]:max-w-[220px] sm:max-w-[390px] lg:max-w-[500px]"
            width={700}
            height={360}
            decoding="async"
          />

          <h1 className="mt-3 text-[11px] font-extrabold uppercase leading-snug tracking-[0.1em] text-black min-[430px]:text-xs sm:mt-5 sm:text-base lg:text-lg">
            Bold drinks. Beautiful moments.
          </h1>
          <p className="mt-2 max-w-48 text-[11px] leading-relaxed text-black min-[430px]:max-w-60 sm:mt-4 sm:max-w-md sm:text-sm lg:text-base">
            {hero.subtext}
          </p>

          <div className="mt-4 flex w-full max-w-44 flex-col justify-center gap-2 min-[430px]:max-w-52 sm:mt-7 sm:max-w-none sm:flex-row sm:gap-3">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-burgundy px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-burgundy-dark sm:gap-2 sm:px-8 sm:py-4 sm:text-sm"
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} aria-hidden />
              View menu
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-brand-burgundy bg-white/70 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.08em] text-brand-burgundy shadow-sm transition hover:-translate-y-0.5 hover:bg-white sm:gap-2 sm:border-2 sm:px-8 sm:py-4 sm:text-sm"
            >
              <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} aria-hidden />
              Book an event
            </a>
          </div>
        </div>

        <figure className="relative z-10 -ml-8 h-full min-h-[300px] w-[calc(100%+2rem)] self-stretch overflow-hidden sm:-ml-12 sm:min-h-[390px] lg:-ml-10 lg:min-h-[520px]">
          <img
            src={hero.imageUrl}
            alt="Splash of Roses mobile drink trailer decorated with roses"
            className="h-full w-full object-cover object-center"
            width={760}
            height={630}
            fetchPriority="high"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#fff3f1] via-[#fff3f1]/70 to-transparent" aria-hidden />
        </figure>
      </div>
    </section>
  );
}
