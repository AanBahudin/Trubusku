import { cn } from '@/lib/utils'
import type { ClientSector } from '../data/clientPage'

type ClientSectorCardProps = {
  item: ClientSector
}

export const ClientSectorCard = ({ item }: ClientSectorCardProps) => {
  const Icon = item.icon

  return (
    <li
      className={cn(
        'flex flex-col gap-5 rounded-2xl border border-slate-200 p-6 transition-shadow duration-300 hover:shadow-md lg:p-8',
        item.highlight ? 'bg-primary-100' : 'bg-background-card'
      )}
    >
      <span
        className={cn(
          'flex h-12 w-12 items-center justify-center rounded-xl',
          item.highlight ? 'bg-background-card' : 'bg-primary-100'
        )}
      >
        <Icon className='h-5 w-5 stroke-primary-700' />
      </span>

      <div className='flex flex-col gap-2'>
        <h3 className='text-lg font-semibold text-text-heading'>{item.title}</h3>
        <p className='text-sm leading-relaxed text-text-body'>{item.description}</p>
      </div>
    </li>
  )
}