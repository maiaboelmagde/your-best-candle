import { useTranslation } from 'react-i18next'
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'
import InfoPage from '../components/InfoPage'
import { siteConfig } from '../config/site'
import { useLocalized } from '../hooks/useLocalized'

export default function Contact() {
  const { t } = useTranslation()
  const l = useLocalized()

  const channels = [
    { key: 'whatsapp', href: `https://wa.me/${siteConfig.whatsappNumber}`, icon: MessageCircle },
    { key: 'instagram', href: siteConfig.instagramUrl, icon: ArrowUpRight },
    { key: 'facebook', href: siteConfig.facebookUrl, icon: ArrowUpRight },
  ] as const

  return (
    <InfoPage pageKey="contact">
      <ul className="grid gap-4 sm:grid-cols-2">
        {channels.map(({ key, href, icon: Icon }) => (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between border border-gold p-5 text-xl transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              {t(`info.contact.${key}`)}
              <Icon size={20} aria-hidden="true" />
            </a>
          </li>
        ))}
        <li className="flex items-center justify-between border border-brown/15 p-5">
          <span>
            <span className="block text-sm text-brown/70">{t('info.contact.location')}</span>
            <span className="text-xl">{l(siteConfig.location)}</span>
          </span>
          <MapPin size={20} className="text-gold" aria-hidden="true" />
        </li>
      </ul>
    </InfoPage>
  )
}
