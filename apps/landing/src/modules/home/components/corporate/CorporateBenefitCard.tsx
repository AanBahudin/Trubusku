import type { CorporateBenefit } from '../../data/corporate'

type CorporateBenefitCardProps = {
  item: CorporateBenefit
}

export const CorporateBenefitCard = ({ item }: CorporateBenefitCardProps) => {
  const Icon = item.icon

  return (
    <li className='flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-background-card p-6 text-center transition-shadow duration-300 hover:shadow-md'>
      <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100'>
        <Icon className='h-5 w-5 stroke-primary-700' />
      </span>

      <h3 className='text-sm font-semibold text-text-heading lg:text-base'>{item.title}</h3>
      <p className='text-xs leading-relaxed text-text-body lg:text-sm'>{item.description}</p>
    </li>
  )
}