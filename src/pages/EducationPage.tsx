import { Award, BookOpen, GraduationCap, School } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export function EducationPage() {
  return (
    <section aria-labelledby="education-heading" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Academic Background</p>
        <h1
          id="education-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Education
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Academic progression from higher secondary schooling at {EDUCATION_DATA.schoolName} to
          undergraduate engineering studies at {EDUCATION_DATA.college}.
        </p>
      </div>

      {/* Section 1: School Education (placed before College Education) */}
      <section aria-labelledby="school-education-heading" className="mt-12">
        <div className="flex flex-wrap items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2447] text-white dark:bg-blue-600"
          >
            <School className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="school-education-heading"
              className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
            >
              School Education
            </h2>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              {EDUCATION_DATA.schoolName}
            </p>
          </div>
        </div>

        <ol className="relative mt-6 space-y-6 pl-8 before:absolute before:bottom-2 before:left-3 before:top-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
          {EDUCATION_DATA.schoolTimeline.map((item, idx) => {
            const Icon = idx === 0 ? BookOpen : Award;
            return (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-2 flex h-6 w-6 items-center justify-center rounded-full border border-[#0F2447] bg-white text-[#0F2447] dark:border-blue-400 dark:bg-slate-900 dark:text-blue-400"
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <article className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                        Year of Passing: {item.yearOfPassing}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                        {item.level}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                        {item.school}
                      </p>
                      {item.group && (
                        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                          <span className="font-semibold text-slate-900 dark:text-white">Group:</span>{' '}
                          {item.group}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:shrink-0">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-950/60">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Marks</p>
                        <p className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-white">
                          {item.marks}
                        </p>
                      </div>
                      <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-center dark:border-blue-900/60 dark:bg-blue-950/40">
                        <p className="text-xs font-medium text-blue-700 dark:text-blue-300">
                          Percentage
                        </p>
                        <p className="mt-1 font-mono text-base font-bold tabular-nums text-[#0F2447] dark:text-blue-400">
                          {item.percentage}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Section 2: College Education */}
      <section aria-labelledby="college-education-heading" className="mt-14 border-t border-slate-200 pt-12 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2447] text-white dark:bg-blue-600"
          >
            <GraduationCap className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="college-education-heading"
              className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
            >
              College Education
            </h2>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              {EDUCATION_DATA.degree} · {EDUCATION_DATA.college}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Expected Graduation</p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              {EDUCATION_DATA.expectedGraduation}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Semester 1 CGPA</p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-blue-700 dark:text-blue-400">
              7.67
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Semester 2 CGPA</p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-blue-700 dark:text-blue-400">
              7.57
            </p>
          </div>
        </div>

        <ol className="relative mt-8 space-y-6 pl-8 before:absolute before:bottom-2 before:left-3 before:top-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
          {EDUCATION_DATA.timeline.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-2 flex h-6 w-6 items-center justify-center rounded-full border border-blue-700 bg-white text-blue-700 dark:border-blue-400 dark:bg-slate-900 dark:text-blue-400"
              >
                <GraduationCap className="h-3.5 w-3.5" />
              </span>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-xs font-medium text-blue-700 tabular-nums dark:text-blue-400">
                    {item.period}
                  </p>
                  <p className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                    {item.metricLabel}: {item.metricValue}
                  </p>
                </div>

                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {item.heading}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                  {item.institution}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
