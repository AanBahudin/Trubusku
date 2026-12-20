import type { AboutStat } from '../../data/about'
import { AboutStatCard } from './AboutStatCard'

type AboutStatsProps = {
  stats: AboutStat[]
}

export const AboutStats = ({ stats }: AboutStatsProps) => (
  <ul className='grid grid-cols-1 gap-x-10 sm:grid-cols-2'>
    {stats.map((stat) => (
      <AboutStatCard key={stat.id} stat={stat} />
    ))}
  </ul>
)