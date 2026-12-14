import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { NAV_ROUTES } from '../utils/portfolioLogic';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#070D19]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          <div className="space-y-3">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {PROFILE_DATA.name}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {PROFILE_DATA.title}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              V.S.B Engineering College, Karur
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {NAV_ROUTES.map((route) => (
              <a
                key={route.id}
                href={route.path}
                onClick={(e) => handleNavClick(e, route.path)}
                className="text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
              >
                {route.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                aria-label="Send email to Ragunath M"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-600 hover:text-blue-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ragunath M on LinkedIn (opens in new tab)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-600 hover:text-blue-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ragunath M on GitHub (opens in new tab)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-600 hover:text-blue-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <p>&copy; {new Date().getFullYear()} {PROFILE_DATA.name}. All rights reserved.</p>
          <p>Built with semantic HTML5, accessible navigation, and light/dark theme support.</p>
        </div>
      </div>
    </footer>
  );
}
