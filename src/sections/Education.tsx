import { ArrowDownRight, Award } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { certificates } from '../content/certificates'
import { education, type EducationItem } from '../content/education'
import { sectionNumber } from '../content/navigation'
import { ui } from '../content/ui'
import { L, useLang, type Lang } from '../i18n'
import { cn } from '../lib/cn'
import { formatMonthYear } from '../lib/format'

/** Os cursos livres entram na linha do tempo com dados calculados a partir dos certificados. */
function coursesItem(lang: Lang): EducationItem {
  const start = certificates.map((c) => c.start).sort()[0]
  const end = certificates.map((c) => c.end).sort().at(-1) ?? start
  const hours = certificates.reduce((s, c) => s + c.hours, 0)
  const text = (template: string) => `${certificates.length} ${template.replace('{hours}', String(hours))}`
  return {
    title: ui.education.coursesTitle,
    institution: 'SENAI-SP',
    status: 'concluido',
    period: `${formatMonthYear(start, lang)} – ${formatMonthYear(end, lang)}`,
    description: L(text(ui.education.coursesText.pt), text(ui.education.coursesText.en)),
    link: { href: '#cursos', label: ui.education.viewCertificates },
  }
}

export function Education() {
  const { t, lang } = useLang()
  const items = [...education, coursesItem(lang)]
  return (
    <section id="formacao" className="grain relative bg-paper-2 py-24 sm:py-32">
      <div className="shell relative">
        <SectionHead index={sectionNumber('formacao')} label={t(ui.education.label)} aside={t(ui.education.aside)} />

        <div className="grid-12 mt-12 gap-y-12 sm:mt-16">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="display text-[clamp(2.5rem,4.6vw,4.25rem)] lg:sticky lg:top-28">
              {t(ui.education.title).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          <ol className="relative col-span-12 lg:col-span-7 lg:col-start-6">
            <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-ink/25" />
            {items.map((item, i) => (
              <li key={item.title.pt} className="relative pb-14 pl-10 last:pb-0">
                <span
                  aria-hidden
                  className={cn(
                    'absolute top-1.5 left-0 size-[11px]',
                    item.status === 'andamento'
                      ? 'bg-signal motion-safe:animate-[pulse-dot_2.4s_infinite]'
                      : 'border border-ink bg-paper-2',
                  )}
                />
                <Reveal delay={i * 0.06}>
                  <p className="eyebrow flex flex-wrap gap-x-3 gap-y-1 text-muted">
                    <span className={item.status === 'andamento' ? 'text-signal-ink' : undefined}>
                      {t(item.status === 'andamento' ? ui.education.ongoing : ui.education.done)}
                    </span>
                    {item.period && <span>{t(item.period)}</span>}
                  </p>
                  <p className="display mt-3 text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.9]">{item.institution}</p>
                  <h3 className="mt-3 text-[1.3rem] leading-tight font-bold tracking-[-0.02em]">{t(item.title)}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-pretty text-muted">{t(item.description)}</p>
                  {item.badge && (
                    <a
                      href={item.badge.href}
                      className="mt-4 inline-flex min-h-11 items-center gap-2.5 border border-signal-ink/40 px-3.5 py-2 text-[0.92rem] font-semibold text-signal-ink transition-colors hover:border-signal-ink hover:bg-signal-ink hover:text-paper"
                    >
                      <Award aria-hidden size={16} className="shrink-0" />
                      {t(item.badge.label)}
                    </a>
                  )}
                  {item.link && (
                    <a href={item.link.href} className="eyebrow group mt-4 flex w-fit min-h-11 items-center gap-2">
                      <span className="link-underline">{t(item.link.label)}</span>
                      <ArrowDownRight
                        aria-hidden
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      />
                    </a>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
