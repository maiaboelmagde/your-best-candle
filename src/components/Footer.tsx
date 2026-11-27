import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/site'
import { useLocalized } from '../hooks/useLocalized'

const explore = [
  { to: '/shop', key: 'nav.shop' },
  { to: '/gifts', key: 'nav.gifts' },
  { to: '/customize', key: 'nav.customize' },
  { to: '/about', key: 'nav.about' },
]

const help = [
  { to: '/faq', key: 'footer.faq' },
  { to: '/candle-care', key: 'footer.candleCare' },
  { to: '/shipping', key: 'footer.shipping' },
  { to: '/returns', key: 'footer.returns' },
  { to: '/contact', key: 'nav.contact' },
]

const linkClass = 'transition-colors duration-300 hover:text-gold'

export default function Footer() {
  const { t } = useTranslation()
  const l = useLocalized()

  return (
    <footer className="mt-20 border-t border-gold bg-brown text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading-en text-2xl">{siteConfig.brandName}</p>
          <div className="my-3 h-px w-10 bg-gold" />
          <p className="text-sm leading-relaxed text-cream/80">{l(siteConfig.tagline)}</p>
          <p className="mt-2 text-sm text-cream/80">{l(siteConfig.location)}</p>
        </div>

        <nav aria-label={t('footer.explore')}>
          <h3 className="mb-4 text-lg text-gold">{t('footer.explore')}</h3>
          <ul className="space-y-2.5 text-sm text-cream/90">
            {explore.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className={linkClass}>{t(i.key)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('footer.help')}>
          <h3 className="mb-4 text-lg text-gold">{t('footer.help')}</h3>
          <ul className="space-y-2.5 text-sm text-cream/90">
            {help.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className={linkClass}>{t(i.key)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-lg text-gold">{t('footer.follow')}</h3>
          <ul className="space-y-2.5 text-sm text-cream/90">
            <li>
              <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className={linkClass}>
                Instagram
              </a>
            </li>
            <li>
              <a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer" className={linkClass}>
                Facebook
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="border-t border-cream/15 py-5 text-center text-xs text-cream/70">
        © {new Date().getFullYear()} {siteConfig.brandName}. {t('footer.rights')}
      </p>
    </footer>
  )
}
