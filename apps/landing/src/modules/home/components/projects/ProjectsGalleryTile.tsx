import type { ProjectGalleryItem } from '../../data/projects'

type ProjectsGalleryTileProps = {
  item: ProjectGalleryItem
}

export const ProjectsGalleryTile = ({ item }: ProjectsGalleryTileProps) => (
  <li className='group relative aspect-8/7 overflow-hidden rounded-2xl bg-secondary-50'>
    <img
      src={item.image}
      alt={item.title}
      draggable={false}
      className='absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
    />

    <div className='absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
      <p className='text-xs font-medium text-white/80'>{item.category}</p>
      <p className='text-sm font-semibold text-white'>{item.title}</p>
    </div>
  </li>
)