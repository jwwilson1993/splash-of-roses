import { useState } from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';
import { business } from '../data/siteData.js';

const initial = { name: '', email: '', eventDate: '', message: '' };

export function ContactSection() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setForm(initial);
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-brand-blush bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-semibold text-brand-burgundy sm:text-4xl">Get in touch</h2>
            <p className="mt-4 text-brand-muted">
              Tell us about your date and guest count. We’ll follow up with availability and menu ideas — this form is
              front-end only for now.
            </p>

            <ul className="mt-8 space-y-4">
              <li>
                <a
                  href={business.phoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-brand-blush bg-brand-cream/50 px-4 py-3 transition hover:border-brand-burgundy/25"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blush text-brand-burgundy">
                    <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">Phone</span>
                    <span className="block font-semibold text-brand-burgundy">{business.phoneDisplay}</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-brand-blush bg-brand-cream/50 px-4 py-3 transition hover:border-brand-burgundy/25"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blush text-brand-burgundy">
                    <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">Email</span>
                    <span className="block font-semibold text-brand-burgundy">{business.email}</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-3 rounded-2xl border border-brand-blush bg-brand-cream/50 px-4 py-3 transition hover:border-brand-burgundy/25"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blush text-brand-burgundy">
                    <Instagram className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">Instagram</span>
                    <span className="block font-semibold text-brand-burgundy">{business.instagramHandle}</span>
                    <span className="text-xs text-brand-muted">Opens in a new tab</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-brand-blush bg-gradient-to-b from-brand-blush/40 to-white p-6 shadow-card sm:p-8">
            {sent ? (
              <p role="status" className="rounded-xl bg-white px-4 py-3 text-sm font-medium text-brand-burgundy shadow-sm">
                Thanks! Your note is demo-only for now — connect this form to email when you are ready.
              </p>
            ) : null}
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="contact-name" className="text-sm font-semibold text-brand-burgundy">
                  Name <span className="text-brand-rose">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mt-2 w-full rounded-xl border border-brand-blush bg-white px-4 py-3 text-brand-burgundy-dark outline-none ring-brand-burgundy/20 transition focus:border-brand-burgundy focus:ring-2"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-sm font-semibold text-brand-burgundy">
                  Email <span className="text-brand-rose">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="mt-2 w-full rounded-xl border border-brand-blush bg-white px-4 py-3 text-brand-burgundy-dark outline-none ring-brand-burgundy/20 transition focus:border-brand-burgundy focus:ring-2"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="contact-date" className="text-sm font-semibold text-brand-burgundy">
                  Event date
                </label>
                <input
                  id="contact-date"
                  name="eventDate"
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => setForm((f) => ({ ...f, eventDate: e.target.value }))}
                  className="mt-2 w-full rounded-xl border border-brand-blush bg-white px-4 py-3 text-brand-burgundy-dark outline-none ring-brand-burgundy/20 transition focus:border-brand-burgundy focus:ring-2"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="text-sm font-semibold text-brand-burgundy">
                  Message <span className="text-brand-rose">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="mt-2 w-full resize-y rounded-xl border border-brand-blush bg-white px-4 py-3 text-brand-burgundy-dark outline-none ring-brand-burgundy/20 transition focus:border-brand-burgundy focus:ring-2"
                  placeholder="Guest count, venue, vibe, menu ideas…"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-brand-burgundy py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-card transition hover:bg-brand-burgundy-dark"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
