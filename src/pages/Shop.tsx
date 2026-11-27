import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Search, SearchX } from 'lucide-react'
import ProductCard from '../features/products/ProductCard'
import { filterProducts, type SortKey } from '../features/products/filterProducts'
import { getCategories, getProducts } from '../services/productService'
import { useLocalized } from '../hooks/useLocalized'

const sortKeys: SortKey[] = ['featured', 'newest', 'priceAsc', 'priceDesc']
const categories = getCategories()
const products = getProducts()

export default function Shop() {
  const { t } = useTranslation()
  const l = useLocalized()
  const [params, setParams] = useSearchParams()

  const category = params.get('category') ?? 'all'
  const query = params.get('q') ?? ''
  const sortParam = params.get('sort') as SortKey | null
  const sort: SortKey = sortParam && sortKeys.includes(sortParam) ? sortParam : 'featured'

  const update = (key: string, value: string, defaultValue: string) => {
    const next = new URLSearchParams(params)
    if (value === defaultValue) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const visible = useMemo(
    () => filterProducts(products, { category, query, sort }),
    [category, query, sort],
  )

  const hasFilters = category !== 'all' || query !== ''

  const chipClass = (active: boolean) =>
    `shrink-0 rounded-sm border px-4 py-2 text-sm transition-colors duration-300 ${
      active
        ? 'border-brown bg-brown text-cream'
        : 'border-brown/30 hover:border-accent hover:text-accent'
    }`

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="animate-fade-up">
        <h1 className="text-4xl md:text-5xl">{t('shop.title')}</h1>
        <div className="my-4 h-px w-12 bg-gold" />
        <p className="text-brown/80">{t('shop.subtitle')}</p>
      </header>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="relative block md:w-80">
          <span className="sr-only">{t('shop.searchLabel')}</span>
          <Search
            size={18}
            className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-brown/60"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => update('q', e.target.value, '')}
            placeholder={t('shop.searchPlaceholder')}
            className="w-full rounded-sm border border-brown/30 bg-cream py-2.5 pe-3 ps-10 text-sm outline-none transition-colors duration-300 focus:border-accent"
          />
        </label>

        <label className="flex items-center gap-2 text-sm">
          <span>{t('shop.sortLabel')}</span>
          <select
            value={sort}
            onChange={(e) => update('sort', e.target.value, 'featured')}
            className="rounded-sm border border-brown/30 bg-cream px-3 py-2.5 outline-none transition-colors duration-300 focus:border-accent"
          >
            {sortKeys.map((k) => (
              <option key={k} value={k}>
                {t(`shop.sort.${k}`)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2" role="group">
        <button className={chipClass(category === 'all')} onClick={() => update('category', 'all', 'all')}>
          {t('shop.all')}
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            className={chipClass(category === c.id)}
            onClick={() => update('category', c.id, 'all')}
          >
            {l(c.name)}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-brown/70" aria-live="polite">
        {t('shop.results', { total: visible.length })}
      </p>

      {visible.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center text-center">
          <SearchX size={40} className="text-gold" aria-hidden="true" />
          <h2 className="mt-4 text-2xl">{t('shop.emptyTitle')}</h2>
          <p className="mt-2 text-brown/70">{t('shop.emptyBody')}</p>
          {hasFilters && (
            <button
              className="btn-primary mt-6"
              onClick={() => setParams(new URLSearchParams(), { replace: true })}
            >
              {t('shop.clear')}
            </button>
          )}
        </div>
      )}
    </section>
  )
}
