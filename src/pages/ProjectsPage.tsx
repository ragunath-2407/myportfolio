import { useState } from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { PortfolioImage } from '../components/PortfolioImage';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
  onNavigate: (path: string) => void;
}

export function ProjectsPage({ onSelectProject, onNavigate }: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectItem['category']>('All');
  const visibleProjects = filterProjects(PROJECTS_DATA, selectedCategory);

  const categories: Array<'All' | ProjectItem['category']> = [
    'All',
    'Environmental Monitoring',
    'Automation',
    'IoT and Embedded Systems',
  ];

  return (
    <section aria-labelledby="projects-heading" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Hardware &amp; IoT Builds</p>
          <h1
            id="projects-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            Projects
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Microcontroller-based systems engineered with ESP32/Arduino, Embedded C, and real-time
            sensor interfacing.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex w-fit max-w-full flex-wrap sm:flex-nowrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {category === 'All' ? 'All Projects' : category}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`mt-10 grid gap-8 ${
          visibleProjects.length >= 3 ? 'md:grid-cols-2 xl:grid-cols-3' : 'lg:grid-cols-2'
        }`}
      >
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <figure className="overflow-hidden border-b border-slate-200 dark:border-slate-800">
              <PortfolioImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </figure>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  {project.category}
                  {project.projectType ? ` · ${project.projectType}` : ''}
                </p>
                <h2 className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Technologies
                  </p>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Key Features
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{project.repoNote}</span>
                </div>

                {project.detailSlug ? (
                  <a
                    href={`/projects/${project.detailSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/projects/${project.detailSlug}`);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2447] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2447] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <span>Inspect System Architecture</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
