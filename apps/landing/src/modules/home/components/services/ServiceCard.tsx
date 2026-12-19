import type { ServiceItem } from '../../data/services'

type ServiceCardProps = {
  service: ServiceItem
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  const Icon = service.icon

  return (
    <article className='group relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary-50'>
      <img
        src={service.image}
        alt={service.title}
        draggable={false}
        className='absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
      />

      <div className='absolute inset-x-4 bottom-4 rounded-xl bg-background-card px-5 py-5 text-center shadow-md'>
        <span className='mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary-100'>
          <Icon className='h-5 w-5 stroke-primary-700' />
        </span>

        <h3 className='mt-3 text-base font-semibold text-text-heading'>{service.title}</h3>
        <p className='mt-1.5 text-xs leading-relaxed text-text-body'>{service.description}</p>
      </div>
    </article>
  )
}