import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

type TestimonialsHeaderProps = {
  badge: string
  title: string
  cta: { label: string; to: string }
}

export const TestimonialsHeader = ({ badge, title, cta }: TestimonialsHeaderProps) => (
  <header className='flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'>
    <div className='flex flex-col items-start gap-4'>
      <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
        <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
        {badge}
      </span>

      <h2 className='max-w-xl text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
        {title}
      </h2>
    </div>

    <Link
      to={cta.to}
      className='inline-flex items-center gap-1 text-sm font-medium text-primary-700 transition-colors hover:text-primary-900'
    >
      <span>{cta.label}</span>
      <ArrowRight className='h-4 w-4' />
    </Link>
  </header>
)