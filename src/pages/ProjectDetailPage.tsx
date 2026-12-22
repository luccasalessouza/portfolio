import {
  ArrowLeft,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  FileCode2,
  FileText,
  Github,
  Layers,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useLanguage } from '../context/language';
import { profile } from '../data/profile';
import { getProjectBySlug, type ProjectStatusKey } from '../data/projects';

const HIGHLIGHT_ICONS = [FileCode2, Cpu, Layers, ShieldCheck] as const;

function getStatusBadgeClasses(statusKey: ProjectStatusKey): string {
  switch (statusKey) {
    case 'in-progress':
      return 'border-amber-300/80 bg-amber-50 text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-300';
    case 'production':
      return 'border-emerald-300/80 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300';
    case 'completed':
      return 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300';
  }
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();

  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const liveDemoUrl = project.links.liveDemoUrl?.trim() || undefined;
  const repoUrl = project.links.repoUrl?.trim() || undefined;
  const productUrl = project.links.productUrl?.trim() || undefined;
  const articleUrl = project.links.articleUrl?.trim() || undefined;
  const hasLinks = Boolean(liveDemoUrl || repoUrl || productUrl || articleUrl);

  return (
    <section
      aria-labelledby="project-detail-heading"
      className="border-b border-zinc-200/80 py-14 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(profile.ui.projectDetail.backToPortfolio)}</span>
        </Link>

        <article className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/60 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="border-b border-zinc-200/80 p-6 sm:p-8 lg:p-10 dark:border-zinc-800/80">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t(project.category)}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${getStatusBadgeClasses(
                  project.status.key,
                )}`}
              >
                {t(project.status.label)}
              </span>
            </div>

            <h1
              id="project-detail-heading"
              className="mt-4 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50"
            >
              {t(project.title)}
            </h1>

            <p className="mt-3 text-lg font-medium text-zinc-800 dark:text-zinc-200">
              {t(project.tagline)}
            </p>

            <div className="mt-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t(profile.ui.projectDetail.overviewTitle)}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {t(project.overview)}
              </p>
            </div>

            <div className="mt-6">
              <h2 className="sr-only">{t(profile.ui.projectDetail.stackTitle)}</h2>
              <ul
                className="flex flex-wrap gap-2"
                aria-label={t(profile.ui.projectDetail.stackTitle)}
              >
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {hasLinks && (
              <div className="mt-7">
                <h2 className="sr-only">{t(profile.ui.projectDetail.linksTitle)}</h2>
                <div className="flex flex-wrap gap-3">
                  {liveDemoUrl && (
                    <a
                      href={liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {project.links.liveDemoLabel ? t(project.links.liveDemoLabel) : 'Live Demo'}
                      </span>
                    </a>
                  )}

                  {repoUrl && (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>{project.links.repoLabel ? t(project.links.repoLabel) : 'GitHub'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  )}

                  {productUrl && (
                    <a
                      href={productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
                    >
                      <span>
                        {project.links.productLabel
                          ? t(project.links.productLabel)
                          : 'Product Page'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  )}

                  {articleUrl && (
                    <a
                      href={articleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {project.links.articleLabel
                          ? t(project.links.articleLabel)
                          : 'Technical Article'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          <div
            aria-label={t(profile.ui.projectDetail.metricsTitle)}
            className="grid grid-cols-2 border-b border-zinc-200/80 sm:grid-cols-4 dark:border-zinc-800/80"
          >
            {project.metrics.map((metric, index) => (
              <div
                key={`${project.slug}-${metric.value}-${index}`}
                className={`p-5 sm:p-6 ${
                  index % 2 === 1 ? 'border-l border-zinc-200/80 dark:border-zinc-800/80' : ''
                } ${
                  index >= 2
                    ? 'border-t border-zinc-200/80 sm:border-t-0 sm:border-l dark:border-zinc-800/80'
                    : ''
                }`}
              >
                <div className="font-mono text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-zinc-50">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                  {t(metric.label)}
                </div>
              </div>
            ))}
          </div>

          <div className="border-b border-zinc-200/80 p-6 sm:p-8 lg:p-10 dark:border-zinc-800/80">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t(profile.ui.projectDetail.problemTitle)}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {t(project.problem)}
            </p>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t(profile.ui.projectDetail.architectureTitle)}
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {project.architectureHighlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length] ?? FileCode2;
                return (
                  <div
                    key={item.title.en}
                    className="rounded-xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/80"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                        {t(item.title)}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {t(item.description)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-zinc-200 bg-white/90 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-950/90">
              <Lock
                className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {t(project.availabilityNote.title)}
                </p>
                <p className="mt-1 leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t(project.availabilityNote.body)}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
