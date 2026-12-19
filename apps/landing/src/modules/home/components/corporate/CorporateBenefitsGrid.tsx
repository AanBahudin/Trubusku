import type { CorporateBenefit } from '../../data/corporate'
import { CorporateBenefitCard } from './CorporateBenefitCard'

type CorporateBenefitsGridProps = {
  items: CorporateBenefit[]
}

export const CorporateBenefitsGrid = ({ items }: CorporateBenefitsGridProps) => (
  <ul className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
    {items.map((item) => (
      <CorporateBenefitCard key={item.id} item={item} />
    ))}
  </ul>
)