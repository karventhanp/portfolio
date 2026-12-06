import React from 'react';
import { skills, education, award } from '../data/portfolio';

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-20 pt-20 sm:pt-28">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Skills</h2>
      <div className="mt-8 border-t border-stone-200 dark:border-stone-800">
        {skills.map((group) => (
          <div
            key={group.group}
            className="flex flex-col gap-3 border-b border-stone-200 py-5 md:flex-row md:gap-12 dark:border-stone-800"
          >
            <p className="font-semibold md:w-52 md:shrink-0">{group.group}</p>
            <div className="flex flex-1 flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm text-stone-900 dark:bg-blue-950/60 dark:text-stone-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl bg-stone-100 p-6 dark:bg-stone-900">
          <p className="text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400">Education</p>
          <p className="mt-2 text-lg font-semibold">
            {education.degree} · {education.institution}
          </p>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{education.details}</p>
        </div>
        <div className="rounded-2xl bg-stone-100 p-6 dark:bg-stone-900">
          <p className="text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400">Recognition</p>
          <p className="mt-2 text-lg font-semibold">
            {award.title} · {award.org}
          </p>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{award.details}</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
