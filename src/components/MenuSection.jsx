import { ShoppingBag } from 'lucide-react';
import { menuItems } from '../data/siteData.js';

function SectionMark() {
  return (
    <div className="mx-auto mb-3 flex max-w-64 items-center justify-center gap-4 text-brand-burgundy" aria-hidden>
      <span className="h-px flex-1 bg-brand-rose/30" />
      <svg className="h-7 w-7 shrink-0" viewBox="0 0 32 32" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M16 28c-4-5.5-10-12-10-19a10 10 0 1020 0c0 7-6 13.5-10 19v2M16 6v8" />
      </svg>
      <span className="h-px flex-1 bg-brand-rose/30" />
    </div>
  );
}

export function MenuSection() {
  return (
    <section id="menu" className="relative scroll-mt-24 overflow-hidden border-t border-brand-blush bg-[#fff0ef] py-12 sm:py-14 lg:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 28%, rgba(176,16,48,.16) 0 6px, transparent 7px), radial-gradient(circle at 86% 18%, rgba(176,16,48,.12) 0 5px, transparent 6px)',
          backgroundSize: '170px 150px',
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <SectionMark />
          <h2 className="font-display text-4xl font-semibold uppercase tracking-[0.08em] text-brand-burgundy sm:text-5xl">
            Our menu
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-black sm:text-base">
            Carefully crafted drinks to keep you refreshed and energized.
          </p>
        </header>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {menuItems.map((item) => (
            <li key={item.id}>
              <article className="group h-full overflow-hidden rounded-md bg-white/78 text-center shadow-card ring-1 ring-brand-blush/70 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <div className="bg-white">
                  <img
                    src={item.imageUrl}
                    alt={`${item.name} drink`}
                    width={240}
                    height={240}
                    className="h-24 w-full object-cover transition duration-500 group-hover:scale-105 min-[430px]:h-28 sm:h-44 lg:h-52"
                    loading="lazy"
                  />
                </div>
                <div className="px-3 pt-3 pb-4 sm:px-5 sm:pt-5 sm:pb-6">
                  <h3 className="font-display text-base font-bold uppercase leading-tight tracking-wide text-brand-burgundy sm:text-xl">
                    {item.name}
                  </h3>
                  <p className="mx-auto mt-2 max-w-40 text-xs leading-snug text-black sm:mt-3 sm:max-w-48 sm:text-sm sm:leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-burgundy px-8 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-burgundy-dark"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden />
            View full menu
          </a>
        </div>
      </div>
    </section>
  );
}
