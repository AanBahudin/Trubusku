import { Wrapper } from '@/shared/components'
import { serviceListItems, servicesPageContent, spaceItems } from '../data/servicesPage'
import { ServicesAbout } from '../components/about/ServicesAbout'
import { ServicesSpaces } from '../components/spaces/ServicesSpaces'
import { ServicesScroller } from '../components/list/ServicesScroller'
import { ServicesHighlight } from '../components/highlight/ServicesHighlight'

const ServicesPage = () => (
  <main className='w-full min-h-screen bg-background pt-28 pb-24 lg:pt-36'>
    <Wrapper className='flex flex-col gap-24 lg:gap-32'>
      <ServicesAbout content={servicesPageContent.about} />

      <ServicesSpaces
        badge={servicesPageContent.spaces.badge}
        title={servicesPageContent.spaces.title}
        description={servicesPageContent.spaces.description}
        items={spaceItems}
      />

      <ServicesScroller
        badge={servicesPageContent.list.badge}
        titleLead={servicesPageContent.list.titleLead}
        titleMuted={servicesPageContent.list.titleMuted}
        description={servicesPageContent.list.description}
        items={serviceListItems}
      />

      <ServicesHighlight content={servicesPageContent.highlight} />
    </Wrapper>
  </main>
)

export default ServicesPage