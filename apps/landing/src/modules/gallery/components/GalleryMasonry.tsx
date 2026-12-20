import type { GalleryPhoto } from '../types'
import { GalleryTile } from './GalleryTile'

type GalleryMasonryProps = {
  columns: GalleryPhoto[][]
  onOpen: (id: string) => void
}

export const GalleryMasonry = ({ columns, onOpen }: GalleryMasonryProps) => (
  <div className='flex items-start gap-4 lg:gap-5'>
    {columns.map((column, columnIndex) => (
      <div key={columnIndex} className='flex min-w-0 flex-1 flex-col gap-4 lg:gap-5'>
        {column.map((photo) => (
          <GalleryTile key={photo.id} photo={photo} onOpen={() => onOpen(photo.id)} />
        ))}
      </div>
    ))}
  </div>
)