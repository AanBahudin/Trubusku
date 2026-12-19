import type { CollectionItem } from '../../data/collection'
import { CollectionCard } from './CollectionCard'

type CollectionBentoGridProps = {
  items: CollectionItem[]
}

export const CollectionBentoGrid = ({ items }: CollectionBentoGridProps) => (
  <ul className='grid grid-cols-1 gap-4 lg:auto-rows-[16rem] lg:grid-cols-3'>
    {items.map((item) => (
      <CollectionCard key={item.id} item={item} />
    ))}
  </ul>
)