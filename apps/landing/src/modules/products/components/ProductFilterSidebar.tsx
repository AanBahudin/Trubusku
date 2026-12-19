import { cn } from '@/lib/utils'
import { productFilterGroups } from '../data/productFilters'
import { useProductFilters } from '../hooks/useProductFilters'
import FilterCheckboxGroup from './FilterCheckboxGroup'

type ProductFilterSidebarProps = {
  className?: string
}

// Sidebar desktop: setiap klik langsung menulis ke URL
const ProductFilterSidebar = ({ className }: ProductFilterSidebarProps) => {
    const { filters, toggleFilter } = useProductFilters()

    return (
        <aside className={cn('hidden w-2/8 flex-col gap-y-6 xl:flex', className)}>
            {productFilterGroups.map((group) => (
                    <FilterCheckboxGroup
                    key={group.key}
                    group={group}
                    selected={filters[group.key] ?? []}
                    onToggle={(value) => toggleFilter(group.key, value)}
                />
            ))}
        </aside>
    )
}

export default ProductFilterSidebar