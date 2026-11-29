import { useTranslation } from 'react-i18next'
import SectionHeading from '../../components/SectionHeading'
import { getReviews } from '../../services/contentService'
import { useLocalized } from '../../hooks/useLocalized'

export default function Reviews() {
  const { t } = useTranslation()
  const l = useLocalized()
  const reviews = getReviews()

  // No real reviews yet = no section (fake reviews are not allowed)
  if (reviews.length === 0) return null

  return (
    <section className="mx-auto max-w-6xl px-4">
      <SectionHeading title={t('home.reviews.title')} />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {reviews.slice(0, 3).map((r) => (
          <figure key={r.id} className="border border-gold p-6">
            <blockquote className="leading-relaxed">“{l(r.text)}”</blockquote>
            <figcaption className="mt-4 text-sm text-brown/70">{r.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
