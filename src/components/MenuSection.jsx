import { menuItems } from '../data/siteData.js';

function SmallRose({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
        d="M16 28c-4-5.5-10-12-10-19a10 10 0 1020 0c0 7-6 13.5-10 19v2M16 6v8"
      />
    </svg>
  );
}

export function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-24 border-t border-brand-blush bg-gradient-to-b from-white to-brand-blush/40 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <SmallRose className="mx-auto mb-3 h-8 w-8 text-brand-burgundy" />
          <h2 className="font-display text-4xl font-semibold uppercase tracking-[0.12em] text-brand-burgundy sm:text-5xl">
            Our menu
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-muted">
            Signature pours made to match your palette. Swap bases, rims, and garnishes for your crowd.
          </p>
        </header>

        <ul className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:gap-5">
          {menuItems.map((item) => (
            <li key={item.id}>
              <article className="group grid h-full grid-cols-[88px_minmax(0,1fr)] items-center gap-4 rounded-lg border border-brand-blush bg-white p-3 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:grid-cols-[104px_minmax(0,1fr)] sm:p-4 lg:grid-cols-[118px_minmax(0,1fr)]">
                <div className="relative overflow-hidden rounded-md bg-brand-blush">
                  <img
                    src={item.imageUrl}
                    alt={`${item.name} drink photo`}
                    width={240}
                    height={240}
                    className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-burgundy/20 to-transparent opacity-45 transition group-hover:opacity-60" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3 border-b border-dashed border-brand-blush pb-2">
                    <h3 className="font-display text-lg font-semibold uppercase leading-tight tracking-wide text-brand-burgundy sm:text-xl">
                      {item.name}
                    </h3>
                    <span className="shrink-0 font-display text-xl font-bold leading-none text-brand-rose sm:text-2xl">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-snug text-brand-muted sm:leading-relaxed">{item.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href="#contact"
            className="rounded-full bg-brand-burgundy px-10 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-burgundy-dark"
          >
            View full menu
          </a>
        </div>
      </div>
    </section>
  );
}
