import { ArrowUpRight, Award, Briefcase, Globe, GraduationCap, Layers } from 'lucide-react';
import { useLanguage } from '../context/language';
import { profile } from '../data/profile';

export function ExperienceAndStack() {
  const { language, t } = useLanguage();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {t(profile.ui.sections.experienceEyebrow)}
        </p>
        <h2
          id="experience-heading"
          className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
        >
          {t(profile.ui.sections.experienceTitle)}
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/30">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>{t(profile.ui.sections.experienceHeading)}</span>
              </div>

              <div className="mt-5 divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
                {profile.experience.map((item, idx) => (
                  <div key={item.id} className={idx === 0 ? 'pb-6' : 'py-6 last:pb-0'}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        {t(item.role)} · {t(item.organization)}
                      </h3>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {t(item.period)}
                      </span>
                    </div>

                    <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {item.product ? `${item.product} · ` : ''}
                      {t(item.location)}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {t(item.summary)}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                      {item.highlights[language].map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/30">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>{t(profile.ui.sections.educationHeading)}</span>
              </div>

              <div className="mt-5 space-y-4">
                {profile.education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {t(edu.degree)}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {edu.institution}
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {t(edu.period)} · {t(edu.location)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {t(edu.details)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>{t(profile.ui.sections.stackHeading)}</span>
              </div>

              <div className="mt-6 space-y-6">
                {profile.stackGroups.map((group) => (
                  <div key={group.id}>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {t(group.label)}
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {group.items[language].map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/30">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>{t(profile.ui.sections.certificatesHeading)}</span>
              </div>

              <div className="mt-5 space-y-4">
                {profile.certificates.map((cert) => (
                  <div key={cert.id}>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {t(cert.title)}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {t(cert.date)} · {cert.workload}
                    </p>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 transition-opacity hover:opacity-70 dark:text-zinc-100"
                    >
                      <span>{t(profile.ui.sections.viewCertificate)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/30">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{t(profile.ui.sections.languagesHeading)}</span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {profile.languages.map((lang) => (
                  <li
                    key={lang.id}
                    className="flex items-center justify-between text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="font-medium text-zinc-950 dark:text-zinc-50">
                      {t(lang.name)}
                    </span>
                    <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                      {t(lang.proficiency)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
