import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type ProjectDetailGalleryProps = {
  images: string[]
  title: string
}

const arrowClass =
  'absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-background-card/80 text-text-heading shadow-sm backdrop-blur-sm transition-colors hover:bg-background-card'

export const ProjectDetailGallery = ({ images, title }: ProjectDetailGalleryProps) => {
  const [index, setIndex] = useState(0)
  const total = images.length

  const goPrev = () => setIndex((current) => (current - 1 + total) % total)
  const goNext = () => setIndex((current) => (current + 1) % total)

  return (
    <div className='relative aspect-16/10 overflow-hidden bg-secondary-50'>
      {images.map((src, i) => (
        <img
          key={`${src}-${i}`}
          src={src}
          alt={`${title}, foto ${i + 1}`}
          draggable={false}
          aria-hidden={i !== index}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
            i === index ? 'opacity-100' : 'opacity-0'
          )}
        />
      ))}

      {total > 1 && (
        <>
          <button
            type='button'
            onClick={goPrev}
            aria-label='Foto sebelumnya'
            className={cn(arrowClass, 'left-4')}
          >
            <ChevronLeft className='h-4 w-4' />
          </button>

          <button
            type='button'
            onClick={goNext}
            aria-label='Foto berikutnya'
            className={cn(arrowClass, 'right-4')}
          >
            <ChevronRight className='h-4 w-4' />
          </button>

          <div className='absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2'>
            {images.map((_, i) => (
              <button
                key={i}
                type='button'
                onClick={() => setIndex(i)}
                aria-label={`Ke foto ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  'h-2 rounded-full bg-white transition-all duration-300',
                  i === index ? 'w-6' : 'w-2 opacity-60 hover:opacity-100'
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}