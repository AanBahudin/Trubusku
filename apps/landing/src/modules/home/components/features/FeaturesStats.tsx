import { AnimatedCounters } from '@/shared/components'
import type { FeatureStat } from '../../data/features'

type FeaturesStatsProps = {
  stats: FeatureStat[]
}

export const FeaturesStats = ({ stats }: FeaturesStatsProps) => (
  <ul className='flex flex-col'>
    {stats.map((stat) => (
      <li
        key={stat.id}
        className='flex items-center justify-between border-b border-slate-200 py-4'
      >
        <span className='text-sm text-text-body lg:text-base'>{stat.label}</span>
        <AnimatedCounters
          end={stat.value}
          suffix={stat.suffix}
          className='text-lg font-semibold text-text-heading lg:text-xl'
        />
      </li>
    ))}
  </ul>
)