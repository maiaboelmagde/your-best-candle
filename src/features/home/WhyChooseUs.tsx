import { useTranslation } from 'react-i18next'
import { Flame, Gift, MessageCircle, Pencil } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'

const items = [
  { icon: Flame, key: 'handmade' },
  { icon: Gift, key: 'gifts' },
  { icon: Pencil, key: 'custom' },
  { icon: MessageCircle, key: 'whatsapp' },
] as const

export default function WhyChooseUs() {
  const { t } = useTranslation()

  return (
    <section className="bg-accent-soft">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading title={t('home.why.title')} />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, key }) => (
            <div key={key}>
              <Icon size={26} className="text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-xl">{t(`home.why.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brown/80">
                {t(`home.why.${key}.body`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
