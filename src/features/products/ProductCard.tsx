import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { Product } from '../../types'
import { useLocalized } from '../../hooks/useLocalized'
import { useFormatPrice } from '../../hooks/useFormatPrice'

interface Props {
    product: Product
    index?: number
}

export default function ProductCard({ product, index = 0 }: Props) {
    const { t } = useTranslation()
    const l = useLocalized()
    const formatPrice = useFormatPrice()

    return (
        <Link
            to={`/products/${product.slug}`}
            className="group block animate-fade-up transition-transform duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
        >
            <div className="relative aspect-square overflow-hidden bg-ivory">
                <img
                    src={product.images?.[0] || "/images/placeholder/candle-placeholder.png"}
                    alt={l(product.name)}
                    loading="lazy"
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/placeholder/candle-placeholder.png";
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute start-3 top-3 flex flex-col items-start gap-1.5">
                    {product.isNew && (
                        <span className="bg-accent px-2.5 py-1 text-xs text-cream">{t('shop.new')}</span>
                    )}
                    {!product.inStock && (
                        <span className="border border-brown/40 bg-cream px-2.5 py-1 text-xs">
                            {t('shop.soldOut')}
                        </span>
                    )}
                </div>

                <span className="absolute inset-x-3 bottom-3 translate-y-2 bg-accent py-2 text-center text-xs text-cream opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {t('shop.viewDetails')}
                </span>
            </div>

            <h3 className="mt-3 text-xl leading-tight">{l(product.name)}</h3>
            <p className="mt-1 text-sm text-brown/80">{formatPrice(product.price)}</p>

            {product.colors.length > 0 && (
                <div className="mt-2 flex gap-1.5" aria-hidden="true">
                    {product.colors.map((c) => (
                        <span
                            key={c.id}
                            title={l(c.name)}
                            className="h-3 w-3 rounded-full border border-brown/20"
                            style={{ backgroundColor: c.hex }}
                        />
                    ))}
                </div>
            )}
        </Link>
    )
}
