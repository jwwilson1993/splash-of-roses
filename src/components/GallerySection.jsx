import { Instagram } from 'lucide-react';
import { business, galleryItems } from '../data/siteData.js';

function RosePair({ className }) {
  return (
    <span className={`inline-flex items-center gap-2 text-brand-burgundy ${className ?? ''}`} aria-hidden>
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M12 21c-3-4.5-8-9-8-15a8 8 0 1116 0c0 6-5 10.5-8 15v2M12 3v6" />
      </svg>
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M12 21c-3-4.5-8-9-8-15a8 8 0 1116 0c0 6-5 10.5-8 15v2M12 3v6" />
      </svg>
    </span>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="scroll-mt-24 bg-brand-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <RosePair />
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold text-brand-burgundy sm:text-5xl">
            Follow the vibes
          </h2>
          <p className="mt-4 max-w-xl text-brand-muted">
            Check out our latest events and creations on{' '}
            <a href={business.instagramUrl} className="font-semibold text-brand-rose underline-offset-4 hover:underline">
              Instagram
            </a>
            !
          </p>
        </header>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {galleryItems.map((item) => (
            <li key={item.id}>
              <figure className="group overflow-hidden rounded-2xl border border-brand-blush bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={600}
                  height={600}
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full bg-brand-burgundy px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-burgundy-dark"
          >
            <Instagram className="h-5 w-5" aria-hidden />
            Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
