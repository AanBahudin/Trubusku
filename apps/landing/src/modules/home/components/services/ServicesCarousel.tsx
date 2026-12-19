import type { KeyboardEvent } from 'react'
import type { ServiceItem } from '../../data/services'
import { SERVICE_GAP, type ServicesSlider } from '../../hooks/useServicesSlider'
import { ServiceCard } from './ServiceCard'

type ServicesCarouselProps = {
  items: ServiceItem[]
  slider: ServicesSlider
}

export const ServicesCarousel = ({ items, slider }: ServicesCarouselProps) => {
  const { visible, position, offset, isDragging, handlers, prev, next } = slider

  // Lebar satu card = (lebar container - gap di antara card yang terlihat) / jumlah card
  const itemWidth = `calc((100% - ${SERVICE_GAP * (visible - 1)}px) / ${visible})`
  // Satu langkah = lebar card + gap, sehingga setiap geser berpindah tepat satu card
  const step = `calc(${itemWidth} + ${SERVICE_GAP}px)`

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <div
      role='region'
      aria-roledescription='carousel'
      aria-label='Daftar layanan'
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className='overflow-hidden rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary-300'
    >
      <ul
        {...handlers}
        className='flex touch-pan-y cursor-grab select-none active:cursor-grabbing'
        style={{
          gap: SERVICE_GAP,
          transform: `translate3d(calc(${-position} * ${step} + ${offset}px), 0, 0)`,
          transition: isDragging ? 'none' : 'transform 700ms ease-in-out',
        }}
      >
        {items.map((item) => (
          <li key={item.id} className='shrink-0' style={{ width: itemWidth }}>
            <ServiceCard service={item} />
          </li>
        ))}
      </ul>
    </div>
  )
}