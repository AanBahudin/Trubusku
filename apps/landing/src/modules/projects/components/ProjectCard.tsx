import { ArrowRight, Clock, MapPin } from 'lucide-react'
import type { Project } from '../data/projects'
import { ProjectCompanyAvatar } from './ProjectCompanyAvatar'
import { ProjectStatusBadge } from './ProjectStatusBadge'

type ProjectCardProps = {
  project: Project
  detailLabel: string
  onOpen: () => void
}

export const ProjectCard = ({ project, detailLabel, onOpen }: ProjectCardProps) => (
  <article className='group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-background-card transition-shadow duration-300 hover:shadow-md'>
    <header className='flex items-center justify-between gap-4 p-5'>
      <div className='flex min-w-0 items-center gap-3'>
        <ProjectCompanyAvatar name={project.company.name} logo={project.company.logo} />

        <div className='flex min-w-0 flex-col'>
          <span className='truncate text-sm font-semibold text-text-heading'>
            {project.company.name}
          </span>
          <span className='text-xs text-text-muted'>{project.dateLabel}</span>
        </div>
      </div>

      <ProjectStatusBadge status={project.status} />
    </header>

    <div className='aspect-16/10 overflow-hidden bg-secondary-50'>
      <img
        src={project.image}
        alt={project.title}
        draggable={false}
        className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
      />
    </div>

    <div className='flex flex-1 flex-col gap-4 p-5'>
      <div className='flex flex-col gap-1.5'>
        <h2 className='text-lg font-semibold text-text-heading'>{project.title}</h2>
        <p className='line-clamp-2 text-sm leading-relaxed text-text-body'>
          {project.description}
        </p>
      </div>

      <ul className='flex flex-wrap gap-2'>
        {project.tags.map((tag) => (
          <li
            key={tag}
            className='rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700'
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className='mt-auto flex flex-col gap-4 border-t border-slate-200 pt-4'>
        <div className='flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted'>
          <span className='inline-flex items-center gap-1.5'>
            <Clock className='h-3.5 w-3.5' />
            {project.duration}
          </span>
          <span className='inline-flex items-center gap-1.5'>
            <MapPin className='h-3.5 w-3.5' />
            {project.location}
          </span>
        </div>

        <button
          type='button'
          onClick={onOpen}
          aria-haspopup='dialog'
          className='flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary-700 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
        >
          <span>{detailLabel}</span>
          <ArrowRight className='h-4 w-4' strokeWidth={2.5} />
        </button>
      </div>
    </div>
  </article>
)