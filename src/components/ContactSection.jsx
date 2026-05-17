import { Calendar, Instagram, Mail, Phone } from 'lucide-react';
import { about, business } from '../data/siteData.js';

export function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-brand-blush py-10 text-brand-burgundy sm:py-12">
      <div className="pointer-events-none absolute -bottom-10 -left-8 h-44 w-44 rounded-full border border-brand-rose/20" aria-hidden />
      <div className="pointer-events-none absolute -right-8 -bottom-10 h-44 w-44 rounded-full border border-brand-rose/20" aria-hidden />

      <div className="relative mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-3 md:gap-10 lg:px-8">
        <div id="about" className="scroll-mt-24">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide">{about.headline}</h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-burgundy-dark">{about.body}</p>
        </div>

        <div className="md:border-x md:border-brand-burgundy/12 md:px-10">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={business.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:underline">
                <Phone className="h-4 w-4" aria-hidden />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="inline-flex items-center gap-3 font-semibold hover:underline">
                <Mail className="h-4 w-4" aria-hidden />
                {business.email}
              </a>
            </li>
            <li>
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-3 font-semibold hover:underline"
              >
                <Instagram className="h-4 w-4" aria-hidden />
                {business.instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide">Book us</h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-burgundy-dark">
            Have an event in mind? Let's make it unforgettable.
          </p>
          <a
            href={`mailto:${business.email}`}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-burgundy px-7 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-burgundy-dark"
          >
            <Calendar className="h-4 w-4" aria-hidden />
            Book an event
          </a>
        </div>
      </div>
    </section>
  );
}
