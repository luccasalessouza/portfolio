import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/language';
import { useTheme } from '../context/theme';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setProjectsOpen(false);
    setMobileMenuOpen(false);
    setMobileProjectsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!projectsOpen) {
      return;
    }

    function handleMouseDown(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProjectsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setProjectsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [projectsOpen]);

  const themeLabel =
    theme === 'dark' ? t(profile.ui.nav.toggleThemeToLight) : t(profile.ui.nav.toggleThemeToDark);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-zinc-950 transition-opacity hover:opacity-75 dark:text-zinc-50"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-zinc-950 text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-950"
          >
            LS
          </span>
          <span>{profile.brandHandle}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          <div ref={dropdownRef} className="relative">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setProjectsOpen((prev) => !prev)}
              aria-expanded={projectsOpen}
              aria-haspopup="menu"
              aria-controls="projects-dropdown-menu"
              data-testid="projects-dropdown-trigger"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              <span>{t(profile.ui.nav.projects)}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  projectsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {projectsOpen && (
              <div
                id="projects-dropdown-menu"
                role="menu"
                aria-label={t(profile.ui.nav.projects)}
                className="absolute left-0 mt-3 w-80 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
              >
                {projects.map((project) => (
                  <Link
                    key={project.slug}
                    to={`/projects/${project.slug}`}
                    role="menuitem"
                    onClick={() => setProjectsOpen(false)}
                    className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-zinc-100 focus:bg-zinc-100 dark:hover:bg-zinc-900 dark:focus:bg-zinc-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
                        {t(project.title)}
                      </span>
                      {project.status.key === 'in-progress' && (
                        <span className="shrink-0 rounded-full border border-amber-300/80 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-300">
                          {t(project.status.label)}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {project.techStack.slice(0, 3).join(' · ')}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/#experience"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            {t(profile.ui.nav.experience)}
          </Link>

          <Link
            to="/#contact"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            {t(profile.ui.nav.contact)}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t(profile.ui.nav.toggleLanguage)}
            data-testid="language-toggle"
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <span
              className={
                language === 'pt-BR'
                  ? 'font-semibold text-zinc-950 dark:text-white'
                  : 'text-zinc-400 dark:text-zinc-500'
              }
            >
              PT
            </span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
              /
            </span>
            <span
              className={
                language === 'en'
                  ? 'font-semibold text-zinc-950 dark:text-white'
                  : 'text-zinc-400 dark:text-zinc-500'
              }
            >
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={theme === 'dark'}
            data-testid="theme-toggle"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t(profile.ui.nav.closeMenu) : t(profile.ui.nav.openMenu)}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-zinc-200/80 bg-white px-4 py-3 md:hidden dark:border-zinc-800/80 dark:bg-zinc-950"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <button
                type="button"
                onClick={() => setMobileProjectsOpen((prev) => !prev)}
                aria-expanded={mobileProjectsOpen}
                aria-controls="mobile-projects-list"
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                <span>{t(profile.ui.nav.projects)}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    mobileProjectsOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileProjectsOpen && (
                <ul
                  id="mobile-projects-list"
                  className="mt-1 ml-3 flex flex-col gap-1 border-l border-zinc-200 pl-3 dark:border-zinc-800"
                >
                  {projects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        to={`/projects/${project.slug}`}
                        onClick={() => {
                          setMobileProjectsOpen(false);
                          setMobileMenuOpen(false);
                        }}
                        className="block rounded-md px-2.5 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                      >
                        {t(project.title)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <Link
                to="/#experience"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                {t(profile.ui.nav.experience)}
              </Link>
            </li>

            <li>
              <Link
                to="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                {t(profile.ui.nav.contact)}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
