import { cn } from '@/lib/utils'
import type { FeatureItem } from '../../data/features'

type FeatureCardProps = {
  item: FeatureItem
  className?: string
}

export const FeatureCard = ({ item, className }: FeatureCardProps) => {
  const Icon = item.icon

  return (
    <li className={cn('group flex flex-col gap-4 border-slate-200 p-6 lg:p-8', className)}>
      <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 transition-colors duration-300 group-hover:bg-primary-700'>
        <Icon className='h-5 w-5 stroke-primary-700 transition-colors duration-300 group-hover:stroke-white' />
      </span>

      <div className='flex flex-col gap-2'>
        <h3 className='text-base font-semibold text-text-heading'>{item.title}</h3>
        <p className='text-sm leading-relaxed text-text-body'>{item.description}</p>
      </div>
    </li>
  )
}