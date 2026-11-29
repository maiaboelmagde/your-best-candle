import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ImageGallery from './ImageGallery'

export default function Hero() {
    const { t } = useTranslation()

    return (
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:gap-12 md:py-16">
            <div>
                <p className="flex animate-fade-up items-center gap-3 text-xs text-accent ltr:uppercase ltr:tracking-[0.14em]">
                    <span className="h-px w-7 bg-gold" aria-hidden="true" />
                    {t('home.hero.label')}
                </p>

                <h1
                    className="mt-4 animate-fade-up text-5xl leading-[1.1] md:text-6xl"
                    style={{ animationDelay: '100ms' }}
                >
                    {t('home.hero.titleStart')}{' '}
                    <em className="text-accent not-italic ltr:italic">{t('home.hero.titleAccent')}</em>{' '}
                    {t('home.hero.titleEnd')}
                </h1>

                <p
                    className="mt-5 max-w-md animate-fade-up leading-relaxed text-brown/80"
                    style={{ animationDelay: '200ms' }}
                >
                    {t('home.hero.body')}
                </p>

                <div
                    className="mt-8 flex animate-fade-up flex-wrap items-center gap-6"
                    style={{ animationDelay: '300ms' }}
                >
                    <Link to="/shop" className="btn-primary">{t('home.hero.cta')}</Link>
                    <Link to="/customize" className="btn-ghost">{t('home.hero.ctaSecondary')}</Link>
                </div>
            </div>

            <div className="relative bg-ivory">
                <ImageGallery />
            </div>
        </section>
    )
}
