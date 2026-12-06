import React from 'react';
import { experience } from '../data/portfolio';

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-20 pt-20 sm:pt-28">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Experience</h2>
      <div className="mt-8 sm:mt-10">
        {experience.map((job, index) => (
          <article
            key={job.company}
            className={`flex flex-col gap-3 py-8 md:flex-row md:gap-12 ${
              index > 0 ? 'border-t border-stone-200 dark:border-stone-800' : 'pt-0'
            }`}
          >
            <div className="text-sm text-stone-600 md:w-52 md:shrink-0 dark:text-stone-400">
              <p>{job.duration}</p>
              <p className="mt-1">{job.location}</p>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.position}</h3>
              <p className="mt-1 font-medium text-blue-700 dark:text-blue-400">{job.company}</p>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed text-stone-600 dark:text-stone-400">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
