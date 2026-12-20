import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { ServiceListItem } from '../../data/servicesPage'

type ServicesScrollCardProps = {
  item: ServiceListItem
}

export const ServicesScrollCard = ({ item }: ServicesScrollCardProps) => (
  <article className='group relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-secondary-50'>
    <img
      src={item.image}
      alt={item.title}
      draggable={false}
      className='absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
    />

    <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent' />

    <div className='absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6'>
      <h3 className='text-xl font-semibold text-white'>{item.title}</h3>
      <p className='line-clamp-3 text-sm leading-relaxed text-white/85'>{item.description}</p>

      <Link
        to={item.to}
        className='mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-background-card px-4 py-2 text-xs font-semibold text-primary-900 transition-colors hover:bg-primary-100'
      >
        <span>{item.cta}</span>
        <ArrowRight className='h-3.5 w-3.5' strokeWidth={2.5} />
      </Link>
    </div>
  </article>
)