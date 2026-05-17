import { Calendar } from 'lucide-react';
import { events } from '../data/siteData.js';

function DividerRose() {
  return (
    <div className="mx-auto mb-3 flex max-w-80 items-center justify-center gap-4 text-white/90" aria-hidden>
      <span className="h-px flex-1 bg-white/30" />
      <svg className="h-7 w-7 shrink-0" viewBox="0 0 32 32" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M16 28c-4-5.5-10-12-10-19a10 10 0 1020 0c0 7-6 13.5-10 19v2M16 6v8" />
      </svg>
      <span className="h-px flex-1 bg-white/30" />
    </div>
  );
}

export function EventsSection() {
  return (
    <section id="events" className="relative scroll-mt-24 overflow-hidden bg-brand-burgundy py-10 text-white sm:py-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,.16) 0 1px, transparent 2px), radial-gradient(circle at 70% 80%, rgba(255,255,255,.12) 0 1px, transparent 2px)',
          backgroundSize: '52px 52px',
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <DividerRose />
          <h2 className="font-display text-4xl font-semibold uppercase tracking-[0.1em] sm:text-5xl">
            Upcoming events
          </h2>
        </header>

        <ul className="mt-8 grid gap-0 divide-y divide-white/20 border-y border-white/20 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {events.map((ev) => (
            <li key={ev.id}>
              <article className="flex h-full gap-4 bg-transparent px-2 py-6 sm:px-6 lg:px-8">
                <Calendar className="mt-1 h-7 w-7 shrink-0 text-brand-blush sm:h-8 sm:w-8" strokeWidth={1.75} aria-hidden />
                <div>
                  <p className="font-display text-3xl font-semibold uppercase leading-none tracking-wide">
                    {ev.month} <span>{ev.day}</span>
                  </p>
                  <p className="mt-2 text-sm font-bold">{ev.title}</p>
                  <p className="sr-only">{ev.dateLong}</p>
                  <p className="mt-1 text-sm text-white/86">{ev.location}</p>
                  <p className="mt-1 text-sm text-white/86">{ev.time}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-7 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-brand-burgundy"
          >
            <Calendar className="h-4 w-4" aria-hidden />
            View all events
          </a>
        </div>
      </div>
    </section>
  );
}
