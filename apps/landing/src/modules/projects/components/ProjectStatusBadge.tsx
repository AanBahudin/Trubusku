import { cn } from '@/lib/utils'
import { projectStatusLabel, type ProjectStatus } from '../data/projects'

const statusStyles: Record<ProjectStatus, string> = {
  completed: 'bg-primary-100 text-primary-700',
  ongoing: 'bg-accent-100 text-text-body',
}

type ProjectStatusBadgeProps = {
  status: ProjectStatus
}

export const ProjectStatusBadge = ({ status }: ProjectStatusBadgeProps) => (
  <span
    className={cn(
      'shrink-0 rounded-full px-3 py-1 text-xs font-medium',
      statusStyles[status]
    )}
  >
    {projectStatusLabel[status]}
  </span>
)