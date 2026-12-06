import React from 'react';
import { profile, stats } from '../data/portfolio';

const Hero = () => {
  return (
    <section id="top" className="scroll-mt-20">
      <div className="flex flex-col gap-6 py-10 sm:gap-10 sm:py-20 md:flex-row md:items-center md:gap-14 lg:py-24">
        <div className="flex min-w-0 flex-1 flex-col gap-5 sm:gap-6">
          <p className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
            <span className="h-2 w-2 shrink-0 rounded-full bg-green-600" aria-hidden="true"></span>
            {profile.currentPosition} · {profile.location}
          </p>
          <h1 className="text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-5xl sm:leading-[1.08] lg:text-6xl">
            {profile.headline}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-stone-600 sm:text-xl dark:text-stone-400">
            {profile.summary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-lg bg-blue-700 px-5 py-3.5 font-semibold text-white hover:bg-blue-800 dark:bg-blue-500 dark:text-stone-950 dark:hover:bg-blue-400"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-stone-300 px-5 py-3.5 font-semibold hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-900"
            >
              Get in touch
            </a>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-stone-600 dark:text-stone-400">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 dark:hover:text-blue-400">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 dark:hover:text-blue-400">
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`} className="break-all hover:text-blue-700 dark:hover:text-blue-400">
              {profile.email}
            </a>
          </div>
        </div>

        <div className="order-first w-24 shrink-0 sm:w-52 md:order-last md:w-72 lg:w-80">
          <img
            src={profile.photo}
            alt={profile.name}
            className="aspect-square w-full rounded-full bg-stone-100 object-cover object-[50%_20%] ring-1 ring-stone-200 sm:aspect-[4/5] sm:rounded-2xl sm:ring-0 dark:bg-stone-900 dark:ring-stone-800"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 lg:grid-cols-4 dark:border-stone-800 dark:bg-stone-800">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-5 sm:p-7 dark:bg-stone-950">
            <p className="text-2xl font-bold tracking-tight sm:text-4xl">{stat.value}</p>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
