import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/language';
import { profile } from '../data/profile';
import { projects, type ProjectStatusKey } from '../data/projects';

function getStatusBadgeClasses(statusKey: ProjectStatusKey): string {
  switch (statusKey) {
    case 'in-progress':
      return 'border-amber-300/80 bg-amber-50 text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-300';
    case 'production':
      return 'border-emerald-300/80 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300';
    case 'completed':
      return 'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300';
  }
}

export function ProjectsGrid() {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {t(profile.ui.sections.projectsEyebrow)}
          </p>
          <h2
            id="projects-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
          >
            {t(profile.ui.sections.projectsTitle)}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {t(profile.ui.sections.projectsSubtitle)}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-zinc-600"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t(project.category)}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${getStatusBadgeClasses(
                      project.status.key,
                    )}`}
                  >
                    {t(project.status.label)}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="after:absolute after:inset-0 focus:outline-none"
                  >
                    {t(project.title)}
                  </Link>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t(project.tagline)}
                </p>
              </div>

              <div className="mt-6">
                <ul className="flex flex-wrap gap-2" aria-label={t(project.title)}>
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-1.5 border-t border-zinc-100 pt-4 text-xs font-semibold text-zinc-900 dark:border-zinc-800/80 dark:text-zinc-100">
                  <span>{t(profile.ui.sections.viewProjectDetails)}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
