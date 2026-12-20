import { useCallback, useState } from 'react'
import { Wrapper } from '@/shared/components'
import { projects, projectsContent } from '../data/projects'
import { ProjectsHeader } from '../components/ProjectsHeader'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectDetailModal } from '../components/ProjectDetailModal'

const ProjectsPage = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selectedProject = projects.find((project) => project.id === selectedId) ?? null

  // useCallback menjaga referensi tetap sama, sehingga efek di modal tidak berjalan ulang
  const closeDetail = useCallback(() => setSelectedId(null), [])

  return (
    <main className='w-full min-h-screen bg-background pt-28 pb-24 lg:pt-36'>
      <Wrapper className='flex flex-col gap-14'>
        <ProjectsHeader
          badge={projectsContent.badge}
          title={projectsContent.title}
          description={projectsContent.description}
        />

        <ul className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>
          {projects.map((project) => (
            <li key={project.id} className='flex'>
              <ProjectCard
                project={project}
                detailLabel={projectsContent.detailLabel}
                onOpen={() => setSelectedId(project.id)}
              />
            </li>
          ))}
        </ul>
      </Wrapper>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={closeDetail} />
      )}
    </main>
  )
}

export default ProjectsPage