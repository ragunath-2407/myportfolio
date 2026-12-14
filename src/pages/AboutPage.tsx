import { ArrowRight, Cpu, Layers, Radio, Target } from 'lucide-react';
import { EDUCATION_DATA, PROFILE_DATA } from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const focusAreas = [
    {
      title: 'Embedded Systems',
      detail: 'Developing reliable microcontroller firmware and interfacing peripherals for real-world control tasks.',
      icon: Cpu,
    },
    {
      title: 'Internet of Things (IoT)',
      detail: 'Connecting environmental and agricultural sensors to remote monitoring dashboards.',
      icon: Radio,
    },
    {
      title: 'VLSI & Hardware Design',
      detail: 'Building strong foundations in integrated circuit concepts, digital electronics, and prototype wiring.',
      icon: Layers,
    },
  ];

  return (
    <section aria-labelledby="about-heading" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">About Me</p>
        <h1
          id="about-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Bridging Electronics Fundamentals with Practical Hardware
        </h1>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
        <article className="space-y-8 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Professional Introduction
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PROFILE_DATA.about}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Alongside my undergraduate coursework at {EDUCATION_DATA.college}, I actively apply
              classroom concepts through hands-on prototyping with ESP32 and Arduino boards,
              Embedded C firmware, and multi-sensor hardware systems.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2.5">
              <Target className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Career Objectives
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              My goal is to deepen my engineering expertise across Embedded Systems, VLSI, and
              Hardware Design while contributing to real-world technology products. I am focused on
              solving practical problems in environmental sensing, automation, and reliable
              microcontroller-based systems through internships, collaborative hackathons, and
              continuous learning.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Technical Interests
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {focusAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <div
                    key={area.title}
                    className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <Icon className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {area.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </article>

        <aside className="space-y-6 lg:col-span-4">
          <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="aspect-square overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
              <PortfolioImage
                src={PROFILE_DATA.profileImage}
                alt="Ragunath M portrait"
                fallbackTitle="Ragunath M"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 space-y-1">
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                {PROFILE_DATA.name}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {EDUCATION_DATA.degree}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {EDUCATION_DATA.college}
              </p>
            </figcaption>
          </figure>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Continue Exploring</h2>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href="/education"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/education');
                }}
                className="inline-flex min-h-[40px] items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>Education Timeline</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/experience"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/experience');
                }}
                className="inline-flex min-h-[40px] items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>Internship at Litz Tech</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="inline-flex min-h-[40px] items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>Hardware Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
