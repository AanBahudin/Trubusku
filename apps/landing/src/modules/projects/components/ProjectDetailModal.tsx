import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { X } from 'lucide-react'
import { projectsContent, type Project } from '../data/projects'
import { ProjectCompanyAvatar } from './ProjectCompanyAvatar'
import { ProjectDetailGallery } from './ProjectDetailGallery'
import { ProjectDetailStats } from './ProjectDetailStats'
import { ProjectStatusBadge } from './ProjectStatusBadge'

type ProjectDetailModalProps = {
  project: Project
  onClose: () => void
}

export const ProjectDetailModal = ({ project, onClose }: ProjectDetailModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    dialogRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    // Kunci scroll halaman di belakang modal, lalu kembalikan saat modal ditutup
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const stats = [
    { id: 'duration', label: projectsContent.stats.duration, value: project.duration },
    { id: 'location', label: projectsContent.stats.location, value: project.location },
    { id: 'date', label: projectsContent.stats.date, value: project.dateLabel },
  ]

  return createPortal(
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      <div
        aria-hidden='true'
        onClick={onClose}
        className='absolute inset-0 bg-black/50 backdrop-blur-sm'
      />

      <div
        ref={dialogRef}
        role='dialog'
        aria-modal='true'
        aria-labelledby='project-detail-title'
        tabIndex={-1}
        className='relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-background-card shadow-xl outline-none'
      >
        <button
          type='button'
          onClick={onClose}
          aria-label='Tutup detail proyek'
          className='absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-background-card shadow-sm transition-colors hover:bg-background-soft'
        >
          <X className='h-4 w-4 stroke-text-heading' />
        </button>

        <div className='overflow-y-auto'>
          <ProjectDetailGallery images={project.gallery} title={project.title} />

          <div className='flex flex-col gap-6 p-6 lg:p-8'>
            <div className='flex flex-col gap-3'>
              <div className='flex items-center justify-between gap-4'>
                <div className='flex min-w-0 items-center gap-3'>
                  <ProjectCompanyAvatar name={project.company.name} logo={project.company.logo} />
                  <span className='truncate text-sm font-semibold text-text-heading'>
                    {project.company.name}
                  </span>
                </div>

                <ProjectStatusBadge status={project.status} />
              </div>

              <h2
                id='project-detail-title'
                className='text-2xl font-semibold leading-tight text-text-heading lg:text-3xl'
              >
                {project.title}
              </h2>
            </div>

            <ProjectDetailStats stats={stats} />

            <p className='text-sm leading-relaxed text-text-body'>{project.fullDescription}</p>

            <section className='flex flex-col gap-3'>
              <h3 className='text-sm font-semibold text-text-heading'>
                {projectsContent.scopeTitle}
              </h3>
              <ul className='flex flex-col gap-2'>
                {project.scope.map((item) => (
                  <li key={item} className='flex items-start gap-3 text-sm text-text-body'>
                    <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500' />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className='flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between'>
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

              <Link
                to={projectsContent.consult.to}
                onClick={onClose}
                className='inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-primary-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
              >
                {projectsContent.consult.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}