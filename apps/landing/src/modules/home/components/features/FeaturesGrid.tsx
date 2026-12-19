import { cn } from '@/lib/utils'
import type { FeatureItem } from '../../data/features'
import { FeatureCard } from './FeatureCard'

const COLUMNS = 2

// Garis tipis hanya di antara sel, tanpa border luar (seperti desain referensi).
// Di mobile semua sel dipisah garis bawah.
const getCellBorderClass = (index: number, total: number) => {
  const isLastItem = index === total - 1
  const isLastRow = index >= Math.floor((total - 1) / COLUMNS) * COLUMNS
  const hasRightNeighbor = index % COLUMNS === 0 && index + 1 < total

  return cn(
    !isLastItem && 'border-b',
    isLastRow ? 'md:border-b-0' : 'md:border-b',
    hasRightNeighbor ? 'md:border-r' : 'md:border-r-0'
  )
}

type FeaturesGridProps = {
  items: FeatureItem[]
}

export const FeaturesGrid = ({ items }: FeaturesGridProps) => (
  <ul className='grid grid-cols-1 md:grid-cols-2'>
    {items.map((item, index) => (
      <FeatureCard
        key={item.id}
        item={item}
        className={getCellBorderClass(index, items.length)}
      />
    ))}
  </ul>
)