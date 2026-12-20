import { useHorizontalScroll } from '@/shared/hooks/useHorizontalScroll'
import type { ServiceListItem } from '../../data/servicesPage'
import { ServicesEyebrow } from '../ServicesEyebrow'
import { ServicesArrowButton } from './ServicesArrowButton'
import { ServicesScrollCard } from './ServicesScrollCard'

type ServicesScrollerProps = {
  badge: string
  titleLead: string
  titleMuted: string
  description: string
  items: ServiceListItem[]
}

export const ServicesScroller = ({
  badge,
  titleLead,
  titleMuted,
  description,
  items,
}: ServicesScrollerProps) => {
  const row = useHorizontalScroll<HTMLUListElement>()

  return (
    <section className='flex flex-col gap-10'>
      <header className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
        <div className='flex flex-col items-start gap-4'>
          <ServicesEyebrow>{badge}</ServicesEyebrow>
          <h2 className='text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
            {titleLead} <span className='text-primary-700'>{titleMuted}</span>
          </h2>
        </div>

        <div className='flex flex-col items-start gap-5 lg:items-end'>
          <p className='max-w-sm text-sm leading-relaxed text-text-body lg:text-right'>
            {description}
          </p>

          <div className='flex items-center gap-2'>
            <ServicesArrowButton
              direction='prev'
              disabled={!row.canScrollPrev}
              onClick={row.scrollPrev}
            />
            <ServicesArrowButton
              direction='next'
              disabled={!row.canScrollNext}
              onClick={row.scrollNext}
            />
          </div>
        </div>
      </header>

      <ul
        ref={row.ref}
        onScroll={row.onScroll}
        className='no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2'
      >
        {items.map((item) => (
          <li key={item.id} className='w-72 shrink-0 snap-start lg:w-80'>
            <ServicesScrollCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}