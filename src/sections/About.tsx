import { Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { sectionNumber } from '../content/navigation'
import { profile } from '../content/profile'
import { ui } from '../content/ui'
import { useT } from '../i18n'
import { useRef, useState } from 'react'
import { cn } from '../lib/cn'
import { useScrub } from '../lib/useScrub'

export function About() {
  const t = useT()
  const { about, photo } = profile
  const frameRef = useRef<HTMLButtonElement>(null)
  const photoRef = useRef<HTMLImageElement>(null)
  // A foto é em preto e branco. No computador fica colorida ao passar o mouse; em qualquer
  // aparelho, um clique (ou toque) deixa colorida até o próximo clique.
  const [colored, setColored] = useState(false)
  useScrub(photoRef, { from: { yPercent: -4 }, to: { yPercent: 4 }, trigger: frameRef })
  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHead index={sectionNumber('sobre')} label={t(ui.about.label)} aside={t(ui.about.aside)} />

        <div className="grid-12 mt-12 gap-y-14 sm:mt-16">
          <Reveal className="col-span-12 sm:col-span-7 md:col-span-5 lg:col-span-4">
            <figure>
              <button
                ref={frameRef}
                type="button"
                aria-pressed={colored}
                onClick={() => setColored((value) => !value)}
                className="group relative block aspect-square w-full cursor-pointer overflow-hidden bg-paper-3"
              >
                <img
                  ref={photoRef}
                  src={photo.src}
                  alt={t(photo.alt)}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    'size-full scale-[1.1] object-cover contrast-[1.08] transition-[filter] duration-700',
                    colored ? 'grayscale-0' : 'grayscale group-hover:grayscale-0',
                  )}
                />
                <span className="sr-only">{t(ui.about.photoColor)}</span>
                <span aria-hidden className="absolute top-3 left-3 size-3 border-t border-l border-bone" />
                <span aria-hidden className="absolute right-3 bottom-3 size-3 border-r border-b border-bone" />
                {/* Dica só em telas de toque, onde não existe "passar o mouse". */}
                <span
                  aria-hidden
                  className={cn(
                    'eyebrow absolute bottom-3 left-3 hidden items-center gap-1.5 bg-carbon/75 px-2 py-1 text-[0.62rem] text-bone transition-opacity duration-500 [@media(hover:none)]:inline-flex',
                    colored && 'opacity-0',
                  )}
                >
                  <span className="size-1.5 rounded-full bg-signal" />
                  {t(ui.about.tapHint)}
                </span>
              </button>
              <figcaption className="eyebrow mt-3 flex justify-between gap-4 text-muted">
                <span>Fig. 01</span>
                <span>{t(photo.caption)}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="col-span-12 md:col-span-7 md:col-start-6 lg:col-span-7 lg:col-start-6">
            <RevealLines
              as="p"
              className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] [font-stretch:110%] text-balance"
              lines={[t(about.lead)]}
            />

            <div className="mt-12 grid gap-x-8 gap-y-8 xl:grid-cols-3 xl:gap-y-10">
              {about.paragraphs.map((p, i) => (
                <Reveal key={p.title.pt} delay={i * 0.08} className="grid gap-x-6 sm:grid-cols-[9rem_1fr] xl:block">
                  <h3 className="eyebrow flex items-center gap-2 self-start pt-1 text-signal-ink xl:pt-0">
                    <span aria-hidden className="size-1.5 bg-signal" />
                    {t(p.title)}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-pretty sm:mt-0 xl:mt-3">{t(p.text)}</p>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <dl className="mt-14 border-b border-ink/15">
                {about.facts.map((f) => (
                  <div key={f.label.pt} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-ink/15 py-3 sm:grid-cols-[10rem_1fr]">
                    <dt className="eyebrow pt-[0.2em] text-muted">{t(f.label)}</dt>
                    <dd className="font-medium">{t(f.value)}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
