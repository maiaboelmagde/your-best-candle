import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/site'
import { usePageTitle } from '../hooks/usePageTitle'

interface Section {
  heading: string
  body: string[]
  list?: boolean
}

interface Props {
  pageKey: string
  children?: ReactNode
}

export default function InfoPage({ pageKey, children }: Props) {
  const { t } = useTranslation()
  const title = t(`info.${pageKey}.title`)
  const intro = t(`info.${pageKey}.intro`)
  const raw = t(`info.${pageKey}.sections`, { returnObjects: true })
  const sections = Array.isArray(raw) ? (raw as Section[]) : []

  usePageTitle(`${title} | ${siteConfig.brandName}`, intro)

  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <header className="animate-fade-up">
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        <div className="my-4 h-px w-12 bg-gold" />
        <p className="leading-relaxed text-brown/80">{intro}</p>
      </header>

      {children && <div className="mt-10">{children}</div>}

      <div className="mt-10 space-y-10">
        {sections.map((s) => (
          <div key={s.heading}>
            <h2 className="text-2xl">{s.heading}</h2>
            {s.list ? (
              <ul className="mt-3 list-disc space-y-2 ps-5 leading-relaxed text-brown/85 marker:text-accent">
                {s.body.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : (
              s.body.map((line) => (
                <p key={line} className="mt-3 leading-relaxed text-brown/85">
                  {line}
                </p>
              ))
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
