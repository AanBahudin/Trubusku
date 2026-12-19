import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

type CorporateIntroProps = {
  eyebrow: string
  title: string
  description: string
  cta: { label: string; to: string }
}

export const CorporateIntro = ({ eyebrow, title, description, cta }: CorporateIntroProps) => (
  <header className='flex flex-col items-start gap-6'>
    <span className='text-xs font-medium uppercase tracking-widest text-primary-700'>
      {eyebrow}
    </span>

    <h2 className='text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
      {title}
    </h2>

    <p className='max-w-lg text-sm leading-relaxed text-text-body lg:text-base'>
      {description}
    </p>

    <Link
      to={cta.to}
      className='inline-flex h-12 items-center gap-2 rounded-xl bg-primary-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
    >
      <span>{cta.label}</span>
      <ArrowRight className='h-4 w-4' strokeWidth={2.5} />
    </Link>
  </header>
)