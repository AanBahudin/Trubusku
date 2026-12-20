import type { GalleryPhoto } from '../types'

type GalleryTileProps = {
  photo: GalleryPhoto
  onOpen: () => void
}

export const GalleryTile = ({ photo, onOpen }: GalleryTileProps) => (
  <button
    type='button'
    onClick={onOpen}
    aria-label={`Perbesar ${photo.title}`}
    className='group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-secondary-50 text-left'
    style={{ aspectRatio: photo.ratio }}
  >
    <img
      src={photo.src}
      alt={photo.alt}
      loading='lazy'
      draggable={false}
      className='absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
    />

    <span className='absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100'>
      <span className='block text-xs text-white/80'>{photo.category}</span>
      <span className='block text-sm font-semibold text-white'>{photo.title}</span>
    </span>
  </button>
)