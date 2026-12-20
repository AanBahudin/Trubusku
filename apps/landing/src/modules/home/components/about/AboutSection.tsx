import { Wrapper } from '@/shared/components'
import { aboutContent, aboutStats } from '../../data/about'
import { AboutIntro } from './AboutIntro'
import { AboutStats } from './AboutStats'

export const AboutSection = () => (
  <section className='w-full bg-background py-20 lg:py-28'>
    <Wrapper className='grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-end lg:gap-16'>
      <AboutIntro
        badge={aboutContent.badge}
        title={aboutContent.title}
        paragraphs={aboutContent.paragraphs}
      />

      <AboutStats stats={aboutStats} />
    </Wrapper>
  </section>
)