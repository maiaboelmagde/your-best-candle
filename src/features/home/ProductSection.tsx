import { useTranslation } from 'react-i18next'
import type { Product } from '../../types'
import SectionHeading from '../../components/SectionHeading'
import ProductCard from '../products/ProductCard'

interface Props {
  title: string
  products: Product[]
  viewAllTo: string
}

export default function ProductSection({ title, products, viewAllTo }: Props) {
  const { t } = useTranslation()
  if (products.length === 0) return null

  return (
    <section className="mx-auto max-w-6xl px-4">
      <SectionHeading title={title} action={{ to: viewAllTo, label: t('home.viewAll') }} />
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  )
}
