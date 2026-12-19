import { Wrapper } from '@/shared/components'
import { projectGallery, projectsContent } from '../../data/projects'
import { ProjectsGallery } from './ProjectsGallery'
import { ProjectsInfoCard } from './ProjectsInfoCard'

export const ProjectsShowcaseSection = () => (
  <section className='w-full py-20 lg:py-28'>
    <Wrapper className='grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12'>
      <ProjectsGallery items={projectGallery} />
      <ProjectsInfoCard content={projectsContent} />
    </Wrapper>
  </section>
)