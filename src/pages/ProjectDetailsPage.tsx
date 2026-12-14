import { ArrowLeft, CheckCircle2, Cpu, Info, Layers, Lightbulb, ShieldAlert, Target, Workflow } from 'lucide-react';
import { PortfolioImage } from '../components/PortfolioImage';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDetailsPageProps {
  project: ProjectItem;
  onNavigate: (path: string) => void;
}

export function ProjectDetailsPage({ project, onNavigate }: ProjectDetailsPageProps) {
  const spec = project.detailsPage;

  return (
    <article aria-labelledby="project-detail-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8">
        <a
          href="/projects"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/projects');
          }}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </a>
      </div>

      <header className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
            {project.category}
            {project.projectType ? ` · ${project.projectType}` : ''}
          </p>
          <h1
            id="project-detail-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {spec?.overview ?? project.description}
          </p>

          <div className="mt-5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Technologies</p>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <PortfolioImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="aspect-[4/3] w-full object-cover"
          />
          <figcaption className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
            {project.repoNote}
          </figcaption>
        </figure>
      </header>

      <div className="mt-12 space-y-8">
        <section
          aria-labelledby="overview-section"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 id="overview-section" className="text-xl font-bold text-slate-900 dark:text-white">
            Project Overview
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {spec?.overview ?? project.description}
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section
            aria-labelledby="problem-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h2 id="problem-section" className="text-xl font-bold text-slate-900 dark:text-white">
                Problem Statement
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {spec?.problemStatement}
            </p>
          </section>

          <section
            aria-labelledby="solution-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2.5">
              <Lightbulb className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h2 id="solution-section" className="text-xl font-bold text-slate-900 dark:text-white">
                Proposed Solution
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {spec?.proposedSolution}
            </p>
          </section>
        </div>

        <section
          aria-labelledby="objectives-section"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2.5">
            <Target className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <h2 id="objectives-section" className="text-xl font-bold text-slate-900 dark:text-white">
              Project Objectives
            </h2>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {(spec?.objectives ?? project.features).map((objective) => (
              <li
                key={objective}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                  aria-hidden="true"
                />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="components-section"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <h2 id="components-section" className="text-xl font-bold text-slate-900 dark:text-white">
              Hardware Components
            </h2>
          </div>
          <p className="mt-2 flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Component specifications use placeholders until exact part numbers and pinouts are
              confirmed.
            </span>
          </p>

          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {(spec?.hardwareComponents ?? []).map((item) => (
              <div
                key={item.component}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <dt className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.component}
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.specification}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="working-principle-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2.5">
              <Workflow className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h2
                id="working-principle-section"
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                Working Principle
              </h2>
            </div>
            <ol className="mt-4 space-y-3">
              {(spec?.workingPrinciple ?? []).map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="architecture-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h2
                id="architecture-section"
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                System Architecture
              </h2>
            </div>
            <ol className="mt-4 space-y-3">
              {project.architectureSteps.map((step, index) => (
                <li
                  key={step.stage}
                  className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {step.stage}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section
            aria-labelledby="outcome-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 id="outcome-section" className="text-xl font-bold text-slate-900 dark:text-white">
              Expected Outcome
            </h2>
            <ul className="mt-4 space-y-2.5">
              {(spec?.expectedOutcome ?? []).map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="enhancements-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 id="enhancements-section" className="text-xl font-bold text-slate-900 dark:text-white">
              Future Enhancements
            </h2>
            <ul className="mt-4 space-y-2.5">
              {(spec?.futureEnhancements ?? []).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                >
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700 dark:bg-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
