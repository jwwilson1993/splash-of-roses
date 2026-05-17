import { Instagram } from 'lucide-react';
import { business, galleryItems } from '../data/siteData.js';

function GalleryMark() {
  return (
    <div className="mx-auto mb-2 flex max-w-56 items-center justify-center gap-3 text-brand-burgundy" aria-hidden>
      <span className="h-px flex-1 bg-brand-rose/25" />
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 32 32" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M16 28c-4-5.5-10-12-10-19a10 10 0 1020 0c0 7-6 13.5-10 19v2M16 6v8" />
      </svg>
      <span className="h-px flex-1 bg-brand-rose/25" />
    </div>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="scroll-mt-24 bg-[#fff7f5] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <GalleryMark />
          <h2 className="font-display text-3xl font-semibold uppercase tracking-[0.08em] text-brand-burgundy sm:text-4xl">
            Follow the vibes
          </h2>
          <p className="mt-2 text-sm text-black sm:text-base">
            Check out our latest events and creations on Instagram!
          </p>
        </header>

        <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {galleryItems.map((item) => (
            <li key={item.id}>
              <figure className="group overflow-hidden rounded-md bg-white shadow-card ring-1 ring-brand-blush/80 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={240}
                  height={200}
                  className="h-32 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-40 lg:h-44"
                  loading="lazy"
                />
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex justify-center">
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-burgundy px-8 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-burgundy-dark"
          >
            <Instagram className="h-4 w-4" aria-hidden />
            Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
