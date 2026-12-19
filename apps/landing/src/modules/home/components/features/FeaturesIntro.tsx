import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/shared/components'

type FeaturesIntroProps = {
  badge: string
  titleLead: string
  titleMuted: string
  description: string
  cta: { label: string; to: string }
}

export const FeaturesIntro = ({
  badge,
  titleLead,
  titleMuted,
  description,
  cta,
}: FeaturesIntroProps) => (
  <header className='flex flex-col items-start gap-6'>
    <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
      <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
      {badge}
    </span>

    <h2 className='text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
      {titleLead}
      <span className='block text-text-muted'>{titleMuted}</span>
    </h2>

    <p className='max-w-md text-sm leading-relaxed text-text-body lg:text-base'>
      {description}
    </p>

    <Button className='w-fit'>
      <Link to={cta.to} className='flex items-center gap-2'>
        <span>{cta.label}</span>
        <ArrowRight className='h-4 w-4' strokeWidth={2.5} />
      </Link>
    </Button>
  </header>
)