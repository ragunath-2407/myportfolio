import { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import {
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  HACKATHONS_DATA,
  PROFILE_DATA,
  PROJECTS_DATA,
  type ProjectItem,
} from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function HomePage({ onNavigate, onSelectProject }: HomePageProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(PROFILE_DATA.typingRoles[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCharCount(PROFILE_DATA.typingRoles[0].length);
      return;
    }

    const currentRole = PROFILE_DATA.typingRoles[roleIndex];

    const timer = window.setTimeout(
      () => {
        if (!isDeleting) {
          if (charCount < currentRole.length) {
            setCharCount((c) => c + 1);
          } else {
            setIsDeleting(true);
          }
        } else if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((idx) => (idx + 1) % PROFILE_DATA.typingRoles.length);
        }
      },
      !isDeleting && charCount === currentRole.length ? 1600 : isDeleting ? 35 : 65,
    );

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex, prefersReducedMotion]);

  const activeRoleText = prefersReducedMotion
    ? PROFILE_DATA.typingRoles.join(' · ')
    : PROFILE_DATA.typingRoles[roleIndex].slice(0, charCount);

  return (
    <div>
      <section aria-labelledby="hero-heading" className="navy-hero-gradient border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="animate-fade-in-up lg:col-span-7">
              <p className="text-sm font-semibold tracking-wide text-blue-700 dark:text-blue-400">
                Electronics &amp; Communication Engineering
              </p>

              <h1
                id="hero-heading"
                className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
              >
                {PROFILE_DATA.name}
              </h1>

              <p className="mt-3 text-base font-medium text-slate-700 sm:text-lg dark:text-slate-300">
                {PROFILE_DATA.title}
              </p>

              <div className="mt-4 min-h-[2rem]" aria-live="polite">
                <p className="font-mono text-sm font-medium text-slate-800 sm:text-base dark:text-blue-300">
                  <span>{activeRoleText}</span>
                  {!prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-4 w-0.5 bg-blue-700 align-middle dark:bg-blue-400"
                    />
                  )}
                </p>
              </div>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE_DATA.about}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/projects');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#0F2447] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE_DATA.resumePdfUrl}
                  download="Ragunath_M_Resume.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-slate-200/80 pt-5 text-sm dark:border-slate-800">
                <a
                  href={PROFILE_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-slate-700 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-slate-700 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="inline-flex items-center gap-2 font-medium text-slate-700 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE_DATA.email}</span>
                </a>
              </div>
            </div>

            <div className="animate-fade-in-up flex justify-center lg:col-span-5 lg:justify-end">
              <figure className="relative w-full max-w-sm">
                <div className="aspect-square overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-xl ring-1 ring-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:ring-slate-700">
                  <PortfolioImage
                    src={PROFILE_DATA.profileImage}
                    alt="Portrait photograph of Ragunath M, Electronics and Communication Engineering student"
                    fallbackTitle="Ragunath M"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-4 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                  {EDUCATION_DATA.college} · Class of {EDUCATION_DATA.expectedGraduation}
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Education</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                B.E. ECE (2029)
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                V.S.B Engineering College, Karur
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Internship</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                {EXPERIENCE_DATA.organization}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {EXPERIENCE_DATA.role}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Hardware Projects</p>
              <p className="mt-1 font-display text-base font-bold tabular-nums text-slate-900 dark:text-white">
                {PROJECTS_DATA.length} Completed Builds
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                ESP32/Arduino · Embedded C · IoT
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Hackathons</p>
              <p className="mt-1 font-display text-base font-bold tabular-nums text-slate-900 dark:text-white">
                {HACKATHONS_DATA.length} × 24-Hour Events
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                NEXORA · Hack the Horizon 2.0
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-projects-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              Featured Engineering Work
            </p>
            <h2
              id="featured-projects-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              Embedded Systems &amp; IoT Prototypes
            </h2>
          </div>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            <span>Explore all projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_DATA.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <figure className="overflow-hidden border-b border-slate-200 dark:border-slate-800">
                  <PortfolioImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </figure>
                <div className="p-6">
                  <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                  <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                {project.detailSlug ? (
                  <a
                    href={`/projects/${project.detailSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/projects/${project.detailSlug}`);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
