import { ArrowUpRight, GitBranch, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/language';
import { profile } from '../data/profile';

export function ContactFooter() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/40">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {t(profile.ui.sections.contactEyebrow)}
          </p>

          <h2 className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            {t(profile.ui.sections.contactTitle)}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {t(profile.ui.sections.contactSubtitle)}
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(profile.location)}</span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.links.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t(profile.ui.sections.emailLabel)}</span>
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={profile.links.gitlab}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              <span>GitLab</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-zinc-800/80 dark:text-zinc-400">
          <p>
            © {currentYear} {profile.fullName}.
          </p>
          <p>{t(profile.ui.sections.footerBuiltWith)}</p>
        </div>
      </div>
    </footer>
  );
}
