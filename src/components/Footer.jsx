import React from 'react';
import { profile } from '../data/portfolio';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-10 text-sm text-stone-600 sm:flex-row sm:justify-between sm:px-6 dark:text-stone-400">
      <p>
        © {year} {profile.name}
      </p>
      <p>
        {profile.location} ·{' '}
        <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="hover:text-blue-700 dark:hover:text-blue-400">
          {profile.phone}
        </a>
      </p>
    </footer>
  );
};

export default Footer;
