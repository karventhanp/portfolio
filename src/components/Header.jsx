import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { profile } from '../data/portfolio';

const links = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur dark:border-stone-800 dark:bg-stone-950/90">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
        <a href="#top" className="text-lg font-bold tracking-tight">
          {profile.name}
        </a>

        <div className="flex items-center gap-2 sm:gap-6">
          <div className="hidden items-center gap-6 text-[15px] text-stone-600 md:flex dark:text-stone-400">
            {links.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="hover:text-blue-700 dark:hover:text-blue-400">
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-stone-200 hover:bg-stone-100 dark:border-stone-800 dark:hover:bg-stone-900"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 sm:inline-flex dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-lg md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-stone-200 px-5 pb-5 pt-2 md:hidden dark:border-stone-800">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-base text-stone-700 dark:text-stone-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex justify-center rounded-lg bg-stone-950 px-4 py-3 text-sm font-semibold text-white dark:bg-white dark:text-stone-950"
          >
            Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
