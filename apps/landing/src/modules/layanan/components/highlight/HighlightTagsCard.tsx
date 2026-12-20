import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

type HighlightTagsCardProps = {
  title: string
  description: string
  tags: string[]
  cta: { label: string; to: string }
}

export const HighlightTagsCard = ({ title, description, tags, cta }: HighlightTagsCardProps) => (
  <article className='flex min-h-80 flex-col justify-between gap-8 rounded-3xl border border-slate-200 bg-background-card p-6 lg:p-8'>
    <div className='flex flex-col gap-3'>
      <h3 className='text-lg font-semibold text-text-heading'>{title}</h3>
      <p className='text-sm leading-relaxed text-text-body'>{description}</p>
    </div>

    <ul className='flex flex-wrap gap-2'>
      {tags.map((tag) => (
        <li
          key={tag}
          className='rounded-full border border-slate-200 bg-background px-3 py-1.5 text-xs font-medium text-text-body'
        >
          #{tag}
        </li>
      ))}
    </ul>

    <Link
      to={cta.to}
      className='inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-900'
    >
      <span>{cta.label}</span>
      <ArrowRight className='h-4 w-4' strokeWidth={2.5} />
    </Link>
  </article>
)