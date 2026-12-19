import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { ProjectsContent } from '../../data/projects'
import { ProjectsStats } from './ProjectsStats'

type ProjectsInfoCardProps = {
  content: ProjectsContent
}

export const ProjectsInfoCard = ({ content }: ProjectsInfoCardProps) => (
  <article className='flex flex-col rounded-3xl border border-slate-200 bg-background-card p-6 lg:p-10'>
    <span className='inline-flex w-fit items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-xs font-medium text-primary-700'>
      <span className='h-1.5 w-1.5 rounded-full bg-primary-300' />
      {content.badge}
    </span>

    <h2 className='mt-6 text-2xl font-semibold leading-tight text-text-heading lg:text-4xl'>
      {content.title}
    </h2>

    <p className='mt-4 text-sm leading-relaxed text-text-body lg:text-base'>
      {content.description}
    </p>

    <ProjectsStats stats={content.stats} />

    <Link
      to={content.cta.to}
      className='mt-auto flex h-12 items-center justify-center gap-2 rounded-xl bg-primary-700 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
    >
      <span>{content.cta.label}</span>
      <ArrowUpRight className='h-4 w-4' strokeWidth={2.5} />
    </Link>
  </article>
)