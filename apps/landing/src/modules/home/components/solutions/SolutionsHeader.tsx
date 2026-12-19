import { Leaf } from 'lucide-react'

type SolutionsHeaderProps = {
  badge: string
  title: string
  description: string
}

export const SolutionsHeader = ({ badge, title, description }: SolutionsHeaderProps) => (
  <header className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
    <div className='flex flex-col items-start gap-4'>
      <span className='inline-flex items-center gap-2 rounded-full border border-slate-200 bg-background-card px-4 py-1.5 text-xs font-medium text-primary-700'>
        <Leaf className='h-3.5 w-3.5' />
        {badge}
      </span>

      <h2 className='max-w-md text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
        {title}
      </h2>
    </div>

    <p className='max-w-sm text-sm leading-relaxed text-text-body lg:text-right'>
      {description}
    </p>
  </header>
)