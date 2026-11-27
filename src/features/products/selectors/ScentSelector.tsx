import type { ProductScent } from '../../../types'
import { useLocalized } from '../../../hooks/useLocalized'

interface Props {
    label: string
    scents: ProductScent[]
    value: string
    onChange: (id: string) => void
}

export default function ScentSelector({ label, scents, value, onChange }: Props) {
    const l = useLocalized()

    return (
        <fieldset>
            <legend className="mb-2 text-sm">{label}</legend>
            <div className="flex flex-wrap gap-2">
                {scents.map((s) => (
                    <label key={s.id} className="cursor-pointer">
                        <input
                            type="radio"
                            name="scent"
                            value={s.id}
                            checked={value === s.id}
                            onChange={() => onChange(s.id)}
                            className="peer sr-only"
                        />
                        <span className="block border border-brown/30 px-4 py-2 text-sm transition-colors duration-300 hover:border-accent peer-checked:border-brown peer-checked:bg-brown peer-checked:text-cream peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                            {l(s.name)}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    )
}
