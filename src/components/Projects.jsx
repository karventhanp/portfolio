import React from 'react';
import { projects } from '../data/portfolio';

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-20 pt-20 sm:pt-28">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Selected projects</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col gap-3 rounded-2xl border border-stone-200 p-6 sm:p-7 dark:border-stone-800"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {project.org}
            </p>
            <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
            <p className="leading-relaxed text-stone-600 dark:text-stone-400">{project.description}</p>
            <p className="text-sm font-medium">{project.result}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-stone-100 px-2.5 py-1 text-[13px] text-stone-600 dark:bg-stone-900 dark:text-stone-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
