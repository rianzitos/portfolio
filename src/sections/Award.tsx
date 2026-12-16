import { Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { Lightbox } from '../components/ui/Dialog'
import { Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { award } from '../content/award'
import { sectionNumber } from '../content/navigation'
import { ui } from '../content/ui'
import { useLang } from '../i18n'
import { formatDate } from '../lib/format'

/** Prêmio Roberto Mange: o principal reconhecimento, logo depois do "Sobre". */
export function Award() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const { certificate } = award

  const facts = [
    { label: ui.award.school, value: t(award.school) },
    { label: ui.award.edition, value: t(award.edition) },
    { label: ui.award.date, value: formatDate(award.date, lang) },
  ]

  return (
    <section id="premio" className="grain relative bg-paper-2 py-24 sm:py-32">
      <div className="shell relative">
        <SectionHead index={sectionNumber('premio')} label={t(ui.award.label)} aside={t(ui.award.aside)} />

        <div className="grid-12 mt-12 gap-y-14 sm:mt-16">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow flex items-center gap-2 text-signal-ink">
              <span aria-hidden className="size-1.5 bg-signal" />
              {t(ui.award.eyebrow)}
            </p>
            <h2 className="display mt-4 text-[clamp(3rem,7.4vw,6.75rem)] leading-[0.86]">
              <span className="block">Roberto</span>
              <span className="block">
                Mange<span className="text-signal">.</span>
              </span>
            </h2>
            <RevealLines
              as="p"
              className="mt-8 text-[clamp(1.35rem,2.3vw,1.9rem)] leading-[1.12] font-semibold tracking-[-0.025em] [font-stretch:110%] text-balance"
              lines={[t(award.title)]}
            />
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-pretty">{t(award.lead)}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-pretty text-muted">{t(award.text)}</p>
              <dl className="mt-10 border-b border-ink/15">
                {facts.map((f) => (
                  <div key={f.label.pt} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-ink/15 py-3 sm:grid-cols-[9rem_1fr]">
                    <dt className="eyebrow pt-[0.2em] text-muted">{t(f.label)}</dt>
                    <dd className="font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6 lg:self-center" delay={0.1} y={40}>
            <figure>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group relative block w-full cursor-zoom-in bg-bone p-[clamp(0.5rem,1.4vw,1rem)] shadow-[0_40px_70px_-40px_rgb(0_0_0/0.45)] transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1"
              >
                <img
                  src={certificate.srcMedium}
                  alt={t(certificate.alt)}
                  width={1400}
                  height={Math.round((1400 * certificate.height) / certificate.width)}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
                <span
                  aria-hidden
                  className="eyebrow absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-carbon/80 px-2.5 py-1.5 text-[0.62rem] text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                >
                  <Maximize2 size={12} />
                  {t(ui.common.enlarge)}
                </span>
                <span className="sr-only">{t(ui.award.enlarge)}</span>
              </button>
              <figcaption className="eyebrow mt-3 flex justify-between gap-4 text-muted">
                <span>Fig. 02</span>
                <span className="text-right">{t(ui.award.caption)}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      <Lightbox
        image={open ? { src: certificate.src, alt: t(certificate.alt), caption: t(ui.award.caption) } : null}
        onClose={() => setOpen(false)}
      />
    </section>
  )
}
