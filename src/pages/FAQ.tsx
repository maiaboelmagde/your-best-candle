import { ChevronDown } from 'lucide-react'
import InfoPage from '../components/InfoPage'
import { getFaqs } from '../services/productService'
import { useLocalized } from '../hooks/useLocalized'

export default function FAQ() {
  const l = useLocalized()

  return (
    <InfoPage pageKey="faq">
      <div className="divide-y divide-brown/15 border-y border-brown/15">
        {getFaqs().map((f) => (
          <details key={f.id} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl [&::-webkit-details-marker]:hidden">
              {l(f.question)}
              <ChevronDown
                size={18}
                className="shrink-0 transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 leading-relaxed text-brown/85">{l(f.answer)}</p>
          </details>
        ))}
      </div>
    </InfoPage>
  )
}
