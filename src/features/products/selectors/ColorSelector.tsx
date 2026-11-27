import type { ProductColor } from '../../../types'
import { useLocalized } from '../../../hooks/useLocalized'

interface Props {
  label: string
  colors: ProductColor[]
  value: string
  onChange: (id: string) => void
}

export default function ColorSelector({ label, colors, value, onChange }: Props) {
  const l = useLocalized()
  const selected = colors.find((c) => c.id === value)

  return (
    <fieldset>
      <legend className="mb-2 text-sm">
        {label}: <span className="text-brown/70">{selected && l(selected.name)}</span>
      </legend>
      <div className="flex flex-wrap gap-3">
        {colors.map((c) => (
          <label key={c.id} title={l(c.name)} className="cursor-pointer">
            <input
              type="radio"
              name="color"
              value={c.id}
              checked={value === c.id}
              onChange={() => onChange(c.id)}
              className="peer sr-only"
            />
            <span
              className="block h-9 w-9 rounded-full border border-brown/20 ring-offset-2 ring-offset-cream transition peer-checked:ring-2 peer-checked:ring-accent peer-focus-visible:ring-2 peer-focus-visible:ring-brown"
              style={{ backgroundColor: c.hex }}
            />
            <span className="sr-only">{l(c.name)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
