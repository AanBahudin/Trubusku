import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

type GalleryActionsProps = {
  cta: { label: string; to: string }
}

export const GalleryActions = ({ cta }: GalleryActionsProps) => (
  <div className='flex justify-center'>
    <Link
      to={cta.to}
      className='inline-flex h-12 items-center gap-2 rounded-xl bg-primary-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
    >
      <span>{cta.label}</span>
      <ArrowRight className='h-4 w-4' strokeWidth={2.5} />
    </Link>
  </div>
)