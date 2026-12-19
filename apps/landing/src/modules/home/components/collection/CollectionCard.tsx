import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'
import type { CollectionItem } from '../../data/collection'

type CollectionCardProps = {
  item: CollectionItem
}

export const CollectionCard = ({ item }: CollectionCardProps) => (
  <li className={cn('h-64 lg:h-auto', item.featured && 'lg:row-span-2')}>
    <Link
      to={item.to}
      className='group relative block h-full overflow-hidden rounded-2xl border border-slate-200 bg-secondary-50'
    >
      <img
        src={item.image}
        alt={item.title}
        draggable={false}
        className='absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
      />

      <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent' />

      <div className='absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5'>
        <h3 className='min-w-0 flex-1 text-base font-semibold text-white lg:text-lg'>
          {item.title}
        </h3>

        <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-primary-900 transition-colors duration-300 group-hover:bg-primary-300'>
          <ArrowUpRight className='h-4 w-4' strokeWidth={2.5} />
        </span>
      </div>
    </Link>
  </li>
)