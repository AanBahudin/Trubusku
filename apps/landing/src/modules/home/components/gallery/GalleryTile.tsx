import { cn } from '@/lib/utils'
import type { GalleryItem, GalleryRatio } from '../../data/gallery'

// Tinggi tetap, lebar mengikuti rasio agar kolase terlihat berbeda-beda
const widthByRatio: Record<GalleryRatio, string> = {
  portrait: 'w-56',
  square: 'w-72',
  landscape: 'w-96',
}

type GalleryTileProps = {
  item: GalleryItem
}

export const GalleryTile = ({ item }: GalleryTileProps) => (
  <figure
    className={cn(
      'group relative h-72 overflow-hidden rounded-2xl border border-slate-200 bg-secondary-50 lg:h-80',
      widthByRatio[item.ratio]
    )}
  >
    <img
      src={item.image}
      alt={item.title}
      draggable={false}
      className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
    />

    <figcaption className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
      <p className='text-xs font-medium text-white/80'>{item.category}</p>
      <p className='text-sm font-semibold text-white'>{item.title}</p>
    </figcaption>
  </figure>
)