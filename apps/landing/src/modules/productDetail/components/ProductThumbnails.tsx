import { cn } from '@/lib/utils'

type ProductThumbnailsProps = {
  images: string[]
  activeIndex: number
  onSelect: (index: number) => void
}

export const ProductThumbnails = ({ images, activeIndex, onSelect }: ProductThumbnailsProps) => (
  <ul
    className='no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 py-1 lg:mx-0 lg:grid lg:grid-cols-7 lg:overflow-visible lg:p-0'
  >
    {images.map((src, index) => {
      const isActive = index === activeIndex

      return (
        <li key={index} className='w-20 shrink-0 snap-start lg:w-auto'>
          <button
            type='button'
            onClick={() => onSelect(index)}
            aria-label={`Lihat gambar ${index + 1}`}
            aria-pressed={isActive}
            className={cn(
              'aspect-square w-full overflow-hidden rounded-lg border bg-secondary-50 transition-colors',
              isActive
                ? 'border-primary-700 ring-1 ring-primary-700'
                : 'border-slate-200 hover:border-primary-300'
            )}
          >
            <img src={src} alt='' draggable={false} className='h-full w-full object-cover' />
          </button>
        </li>
      )
    })}
  </ul>
)