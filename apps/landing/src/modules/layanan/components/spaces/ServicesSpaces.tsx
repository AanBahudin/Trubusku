import type { ServiceSpace } from '../../data/servicesPage'
import { ServicesEyebrow } from '../ServicesEyebrow'
import { ServicesSpaceCard } from './ServicesSpaceCard'

type ServicesSpacesProps = {
  badge: string
  title: string
  description: string
  items: ServiceSpace[]
}

export const ServicesSpaces = ({ badge, title, description, items }: ServicesSpacesProps) => (
  <section className='flex flex-col gap-10'>
    <header className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
      <div className='flex flex-col items-start gap-4'>
        <ServicesEyebrow>{badge}</ServicesEyebrow>
        <h2 className='max-w-xl text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
          {title}
        </h2>
      </div>

      <p className='max-w-sm text-sm leading-relaxed text-text-body lg:text-right'>
        {description}
      </p>
    </header>

    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6'>
      {items.map((item) => (
        <ServicesSpaceCard key={item.id} item={item} />
      ))}
    </div>
  </section>
)