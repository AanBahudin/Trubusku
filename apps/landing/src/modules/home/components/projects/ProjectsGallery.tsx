import type { ProjectGalleryItem } from '../../data/projects'
import { ProjectsGalleryTile } from './ProjectsGalleryTile'

type ProjectsGalleryProps = {
  items: ProjectGalleryItem[]
}

export const ProjectsGallery = ({ items }: ProjectsGalleryProps) => (
  <ul className='grid grid-cols-2 gap-3 lg:gap-4'>
    {items.map((item) => (
      <ProjectsGalleryTile key={item.id} item={item} />
    ))}
  </ul>
)