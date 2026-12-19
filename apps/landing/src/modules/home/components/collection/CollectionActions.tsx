import { Link } from 'react-router'

type CollectionActionsProps = {
  cta: { label: string; to: string }
}

export const CollectionActions = ({ cta }: CollectionActionsProps) => (
  <div className='flex justify-center'>
    <Link
      to={cta.to}
      className='inline-flex h-11 items-center rounded-full border border-slate-200 bg-background-card px-6 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100'
    >
      {cta.label}
    </Link>
  </div>
)