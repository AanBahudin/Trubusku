type ProjectDetailStat = {
  id: string
  label: string
  value: string
}

type ProjectDetailStatsProps = {
  stats: ProjectDetailStat[]
}

export const ProjectDetailStats = ({ stats }: ProjectDetailStatsProps) => (
  <ul className='grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-background py-4'>
    {stats.map((stat) => (
      <li key={stat.id} className='flex min-w-0 flex-col items-center gap-1 px-3 text-center'>
        <span className='w-full truncate text-sm font-semibold text-text-heading'>
          {stat.value}
        </span>
        <span className='text-xs text-text-muted'>{stat.label}</span>
      </li>
    ))}
  </ul>
)