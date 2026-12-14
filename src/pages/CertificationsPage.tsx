import { Award } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';

export function CertificationsPage() {
  return (
    <section aria-labelledby="certifications-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Verified Learning</p>
        <h1
          id="certifications-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Certifications
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Coursework foundations, industry internship credentials, and hackathon participation
          certificates.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {CERTIFICATIONS_DATA.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  {cert.category}
                </span>
                <Award className="h-5 w-5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
              </div>

              <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                {cert.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                Issued by {cert.issuer}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {cert.details}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
