import { useState } from 'react';
import { Code2, Cpu } from 'lucide-react';
import { SKILLS_DATA, type SkillItem } from '../data/portfolioData';
import { filterSkills } from '../utils/portfolioLogic';

export function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillItem['category']>('All');
  const visibleSkills = filterSkills(SKILLS_DATA, activeCategory);

  const filterOptions: Array<'All' | SkillItem['category']> = [
    'All',
    'Programming',
    'Technical Domains',
  ];

  return (
    <section aria-labelledby="skills-heading" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Capabilities</p>
          <h1
            id="skills-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            Technical Skills
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Programming languages and core hardware domains practiced through coursework, internship
            training, and embedded prototypes.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter skills by category"
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
        >
          {filterOptions.map((option) => {
            const isActive = activeCategory === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveCategory(option)}
                aria-pressed={isActive}
                className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {option === 'All' ? 'All Skills' : option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkills.map((skill) => {
          const isProgramming = skill.category === 'Programming';
          const Icon = isProgramming ? Code2 : Cpu;
          return (
            <article
              key={skill.name}
              className="animate-fade-in-up group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
                    {skill.category}
                  </span>
                  <Icon className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                </div>

                <h2 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.context}
                </p>
              </div>

              <div className="mt-5 pt-4">
                <div
                  aria-hidden="true"
                  className="h-1 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                >
                  <div className="h-full w-full origin-left scale-x-75 rounded-full bg-gradient-to-r from-[#0F2447] to-blue-600 transition-transform duration-300 group-hover:scale-x-100 dark:from-blue-600 dark:to-blue-400" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
