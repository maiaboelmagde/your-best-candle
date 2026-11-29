import { useTranslation } from 'react-i18next'
import SectionHeading from '../../components/SectionHeading'
import { siteConfig } from '../../config/site'
import { getInstagramImages } from '../../services/contentService'

export default function InstagramSection() {
  const { t } = useTranslation()
  const images = getInstagramImages()

  return (
    <section className="mx-auto max-w-6xl px-4">
      <SectionHeading title={t('home.instagram.title')} />
      <p className="mt-4 text-brown/80">{t('home.instagram.body')}</p>

      {images.length > 0 && (
        <ul className="mt-8 grid grid-cols-3 gap-2 md:grid-cols-6">
          {images.slice(0, 6).map((src, i) => (
            <li key={`${src}-${i}`}>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={t('home.instagram.cta')}
                className="block aspect-square overflow-hidden bg-ivory"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </a>
            </li>
          ))}
        </ul>
      )}

      <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="btn-outline mt-8">
        {t('home.instagram.cta')}
      </a>
    </section>
  )
}
