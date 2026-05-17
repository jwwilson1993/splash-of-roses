import { about } from '../data/siteData.js';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-brand-blush bg-gradient-to-br from-brand-blush/70 via-white to-brand-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-semibold text-brand-burgundy sm:text-4xl">{about.headline}</h2>
        <p className="mt-5 text-lg leading-relaxed text-brand-muted">{about.body}</p>
        <a
          href="#contact"
          className="mt-10 inline-flex rounded-2xl bg-brand-burgundy px-10 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-burgundy-dark"
        >
          Plan your pour list
        </a>
      </div>
    </section>
  );
}
