import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'
import type { ServiceSpace } from '../../data/servicesPage'

type ServicesSpaceCardProps = {
  item: ServiceSpace
}

export const ServicesSpaceCard = ({ item }: ServicesSpaceCardProps) => (
  <article
    className={cn(
      'group relative min-h-96 overflow-hidden rounded-3xl border border-slate-200 bg-secondary-50',
      item.wide && 'md:col-span-2'
    )}
  >
    <img
      src={item.image}
      alt={item.title}
      draggable={false}
      className='absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
    />

    <div className='absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent' />

    <div className='absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-6 lg:p-8'>
      <h3 className='text-2xl font-semibold text-white lg:text-3xl'>{item.title}</h3>
      <p className='max-w-md text-sm leading-relaxed text-white/85'>{item.description}</p>

      <Link
        to={item.to}
        className='inline-flex h-11 items-center gap-2 rounded-full bg-primary-700 pl-5 pr-1.5 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
      >
        <span>{item.cta}</span>
        <span className='flex h-8 w-8 items-center justify-center rounded-full bg-white text-primary-900'>
          <ArrowRight className='h-4 w-4' strokeWidth={2.5} />
        </span>
      </Link>
    </div>
  </article>
)