import React from 'react';
import { profile } from '../data/portfolio';

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-20 pt-20 sm:pt-28">
      <div className="flex flex-col gap-8 rounded-3xl bg-stone-950 p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-14 dark:bg-stone-100 dark:text-stone-950">
        <div className="flex max-w-xl flex-col gap-3">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let’s build something together.</h2>
          <p className="text-lg leading-relaxed opacity-80">
            Open to full stack and senior frontend roles. Reach me by email or LinkedIn.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-lg bg-white px-5 py-3.5 text-center font-semibold text-stone-950 hover:bg-stone-200 dark:bg-stone-950 dark:text-white dark:hover:bg-stone-800"
          >
            Email me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-stone-600 px-5 py-3.5 text-center font-semibold hover:bg-white/10 dark:border-stone-400 dark:hover:bg-stone-950/10"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
