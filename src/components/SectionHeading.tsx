import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface Props {
  title: string
  action?: { to: string; label: string }
}

export default function SectionHeading({ title, action }: Props) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-3xl md:text-4xl">{title}</h2>
        <div className="mt-3 h-px w-12 bg-gold" />
      </div>
      {action && (
        <Link to={action.to} className="btn-ghost inline-flex shrink-0 items-center gap-1.5">
          {action.label}
          <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
