import { AnimatedCounters } from '@/shared/components'
import type { ProjectStat } from '../../data/projects'

type ProjectsStatsProps = {
  stats: ProjectStat[]
}

export const ProjectsStats = ({ stats }: ProjectsStatsProps) => (
  <ul className='my-10 grid grid-cols-2 gap-6 text-center'>
    {stats.map((stat) => (
      <li key={stat.id} className='flex flex-col items-center gap-2'>
        <AnimatedCounters
          end={stat.value}
          suffix={stat.suffix}
          className='text-5xl font-bold text-primary-700 lg:text-6xl'
        />
        <span className='text-sm text-text-body'>{stat.label}</span>
      </li>
    ))}
  </ul>
)