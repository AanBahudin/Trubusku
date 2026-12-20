import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

type ClientIntroProps = {
  badge: string
  title: string
  description: string
  cta: { label: string; to: string }
}

export const ClientIntro = ({ badge, title, description, cta }: ClientIntroProps) => (
  <div className='grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16'>
    <span className='flex items-start gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
      <span className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500' />
      {badge}
    </span>

    <div className='flex flex-col items-start gap-6'>
      <h1 className='text-3xl font-semibold leading-tight text-text-heading lg:text-5xl'>
        {title}
      </h1>

      <p className='max-w-2xl text-sm leading-relaxed text-text-body lg:text-base'>
        {description}
      </p>

      <Link
        to={cta.to}
        className='inline-flex h-11 items-center gap-2 rounded-full bg-primary-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
      >
        <span>{cta.label}</span>
        <ArrowRight className='h-4 w-4' strokeWidth={2.5} />
      </Link>
    </div>
  </div>
)