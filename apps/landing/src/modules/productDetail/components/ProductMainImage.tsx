import { useState, type PointerEvent } from 'react'
import { cn } from '@/lib/utils'

type ProductMainImageProps = {
  src: string
  alt: string
  zoomLevel?: number
}

// Posisi cursor dalam persen terhadap area gambar
const getOrigin = (e: PointerEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect()
  return {
    x: ((e.clientX - rect.left) / rect.width) * 100,
    y: ((e.clientY - rect.top) / rect.height) * 100,
  }
}

export const ProductMainImage = ({ src, alt, zoomLevel = 2 }: ProductMainImageProps) => {
  const [isZoomed, setIsZoomed] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    // Hanya untuk mouse, supaya tap di HP tidak memicu zoom
    if (e.pointerType !== 'mouse') return
    setOrigin(getOrigin(e))
    setIsZoomed(true)
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (isZoomed) setOrigin(getOrigin(e))
  }

  const handlePointerLeave = () => setIsZoomed(false)

  return (
    <div
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-secondary-50',
        isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
      )}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className='h-full w-full select-none object-cover transition-transform duration-200 ease-out'
        style={{
          transform: `scale(${isZoomed ? zoomLevel : 1})`,
          transformOrigin: `${origin.x}% ${origin.y}%`,
        }}
      />
    </div>
  )
}