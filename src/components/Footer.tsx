import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/site'
import { useLocalized } from '../hooks/useLocalized'

export default function Footer() {
  const { t } = useTranslation()
  const l = useLocalized()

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

  return (
    <footer className="mt-16 bg-plum text-butter">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-heading-en text-xl font-semibold">{siteConfig.brandName}</p>
          <p className="mt-2 text-sm opacity-80">{l(siteConfig.tagline)}</p>
          <p className="mt-2 text-sm opacity-80">{l(siteConfig.location)}</p>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">{t('footer.explore')}</h3>
          <ul className="space-y-2 text-sm opacity-90">
            {explore.map((i) => (
              <li key={i.to}><Link to={i.to} className="hover:text-candy">{t(i.key)}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">{t('footer.help')}</h3>
          <ul className="space-y-2 text-sm opacity-90">
            {help.map((i) => (
              <li key={i.to}><Link to={i.to} className="hover:text-candy">{t(i.key)}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">{t('footer.follow')}</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-candy">Instagram</a></li>
            <li><a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer" className="hover:text-candy">Facebook</a></li>
          </ul>
        </div>
      </div>

      <p className="border-t border-butter/20 py-4 text-center text-xs opacity-70">
        © {new Date().getFullYear()} {siteConfig.brandName}. {t('footer.rights')}
      </p>
    </footer>
  )
}
