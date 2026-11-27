import { Minus, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { MAX_QTY as MAX, MIN_QTY as MIN } from '../../cart/cartUtils'

interface Props {
    value: number
    onChange: (value: number) => void
}

export default function QuantitySelector({ value, onChange }: Props) {
    const { t } = useTranslation()
    const btn =
        'grid h-11 w-11 place-items-center transition-colors duration-300 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40'

    return (
        <div className="inline-flex items-center border border-brown/30 ">
            <button
                type="button"
                aria-label={t('product.decrease')}
                disabled={value <= MIN}
                onClick={() => onChange(value - 1)}
                className={btn}
            >
                <Minus size={16} />
            </button>
            <span className="w-10 text-center text-sm" aria-live="polite">
                {value}
            </span>
            <button
                type="button"
                aria-label={t('product.increase')}
                disabled={value >= MAX}
                onClick={() => onChange(value + 1)}
                className={btn}
            >
                <Plus size={16} />
            </button>
        </div>
    )
}
