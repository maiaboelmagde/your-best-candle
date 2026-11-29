import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import { getCategories } from '../../services/productService'
import { useLocalized } from '../../hooks/useLocalized'

export default function CategoryGrid() {
  const { t } = useTranslation()
  const l = useLocalized()

  return (
    <section className="mx-auto max-w-6xl px-4">
      <SectionHeading title={t('home.categories.title')} />
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {getCategories().map((c) => (
          <Link key={c.id} to={`/shop?category=${c.id}`} className="group block">
            <div className="aspect-[4/3] overflow-hidden bg-ivory">
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between border-b border-brown pb-2 pt-3 transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
              <h3 className="text-xl">{l(c.name)}</h3>
              <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
