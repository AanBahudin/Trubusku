import { Link } from 'react-router'

type CtaLink = {
  label: string
  to: string
}

type ServicesActionsProps = {
  cta: {
    primary: CtaLink
    secondary: CtaLink
  }
}

export const ServicesActions = ({ cta }: ServicesActionsProps) => (
  <div className='flex flex-wrap items-center justify-center gap-3'>
    <Link
      to={cta.primary.to}
      className='inline-flex h-11 items-center rounded-full bg-primary-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
    >
      {cta.primary.label}
    </Link>

    <Link
      to={cta.secondary.to}
      className='inline-flex h-11 items-center rounded-full border border-slate-200 bg-background-card px-6 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100'
    >
      {cta.secondary.label}
    </Link>
  </div>
)