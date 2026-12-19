import type { SolutionItem } from '../../data/solutions'
import { SolutionTabItem } from './SolutionTabItem'

type SolutionsTabListProps = {
  items: SolutionItem[]
  activeId: string
  onSelect: (id: string) => void
}

export const SolutionsTabList = ({ items, activeId, onSelect }: SolutionsTabListProps) => (
  <ul className='flex flex-col gap-2 lg:justify-center'>
    {items.map((item, index) => (
      <SolutionTabItem
        key={item.id}
        item={item}
        index={index}
        isActive={item.id === activeId}
        onSelect={() => onSelect(item.id)}
      />
    ))}
  </ul>
)