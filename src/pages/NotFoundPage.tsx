import { ArrowLeft, Home } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6"
    >
      <p className="font-mono text-sm font-semibold text-blue-700 tabular-nums dark:text-blue-400">
        Error 404
      </p>
      <h1
        id="not-found-heading"
        className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
      >
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-base text-slate-600 dark:text-slate-300">
        The page you requested does not exist or may have moved. Use the navigation bar or return
        home to explore Ragunath M’s engineering portfolio.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F2447] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </a>

        <a
          href="/projects"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/projects');
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>View Projects</span>
        </a>
      </div>
    </section>
  );
}
