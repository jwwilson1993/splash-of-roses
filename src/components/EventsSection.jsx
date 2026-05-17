import { Calendar } from 'lucide-react';
import { events } from '../data/siteData.js';

function RoseWhite({ className }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
        d="M18 32c-5-6-11-14-11-22a11 11 0 1122 0c0 8-6 16-11 22v2M18 4v9"
      />
    </svg>
  );
}

export function EventsSection() {
  return (
    <section
      id="events"
      className="relative scroll-mt-24 overflow-hidden bg-brand-burgundy py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, white 1px, transparent 1px),
            radial-gradient(circle at 80% 70%, white 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-24 top-1/4 h-64 w-64 rounded-full bg-white/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <RoseWhite className="mx-auto mb-3 h-9 w-9 text-white/90" />
          <h2 className="font-display text-4xl font-semibold uppercase tracking-[0.1em] sm:text-5xl">
            Upcoming events
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/85">
            Pop by the cart, say hi, and taste what’s pouring — dates update as we book new stops.
          </p>
        </header>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((ev) => (
            <li key={ev.id}>
              <article className="flex h-full flex-col rounded-2xl border border-white/25 bg-white/5 p-5 shadow-lg backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-white/40 hover:bg-white/10">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-brand-blush" strokeWidth={1.75} aria-hidden />
                  <div>
                    <p className="text-lg font-bold leading-none tracking-wide">
                      {ev.month} <span className="text-2xl font-display">{ev.day}</span>
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold">{ev.title}</p>
                    <p className="sr-only">{ev.dateLong}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/85">{ev.description}</p>
                <p className="mt-4 text-xs uppercase tracking-wider text-white/75">{ev.location}</p>
                <p className="mt-1 text-sm font-medium text-white/90">{ev.time}</p>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="rounded-full border-2 border-white px-10 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-brand-burgundy"
          >
            View all events
          </a>
        </div>
      </div>
    </section>
  );
}
