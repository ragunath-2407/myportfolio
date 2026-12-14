import { Calendar, MapPin, Trophy } from 'lucide-react';
import { HACKATHONS_DATA } from '../data/portfolioData';

export function AchievementsPage() {
  return (
    <section aria-labelledby="achievements-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Competitive Events</p>
        <h1
          id="achievements-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Hackathons &amp; Achievements
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Participating in intensive 24-hour engineering hackathons to prototype ideas under
          real-world constraints.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {HACKATHONS_DATA.map((event, index) => (
          <article
            key={event.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  0{index + 1}. {event.format}
                </span>
                <Trophy className="h-5 w-5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
              </div>

              <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                {event.name}
              </h2>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Organizer and Venue</dt>
                    <dd>{event.organizer}</dd>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Calendar className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Event Dates</dt>
                    <dd className="font-mono text-xs font-medium tabular-nums">{event.dates}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-4 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-300">
              Role: {event.role}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
