import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_DATA, PROFILE_DATA } from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';

export function ExperiencePage() {
  return (
    <section aria-labelledby="experience-heading" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Industry Training</p>
        <h1
          id="experience-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Internship Experience
        </h1>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-400">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>{EXPERIENCE_DATA.organization}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{EXPERIENCE_DATA.duration}</span>
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
              {EXPERIENCE_DATA.role}
            </h2>

            <ul className="mt-6 space-y-4">
              {EXPERIENCE_DATA.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-slate-700 dark:text-slate-300">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            Focus Areas: Microcontroller Hardware · Sensor Interfacing · Embedded Systems · IoT
          </div>
        </article>

        <figure className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex-1 overflow-hidden">
            <PortfolioImage
              src={PROFILE_DATA.heroWorkspaceImage}
              alt="Embedded systems and hardware design engineering workbench with development boards and test instruments"
              fallbackTitle="Embedded Systems Workbench"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="border-t border-slate-200 px-5 py-3.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
            Hands-on microcontroller prototyping, sensor calibration, and Embedded Systems &amp; IoT
            training environment.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
