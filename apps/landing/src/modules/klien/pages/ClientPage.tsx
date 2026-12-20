import { Wrapper } from '@/shared/components'
import {
  clientIntro,
  clientLogoSection,
  clientLogos,
  clientSectorSection,
  clientSectors,
  clientTabs,
} from '../data/clientPage'
import { ClientPageTabs } from '../components/ClientPageTabs'
import { ClientIntro } from '../components/ClientIntro'
import { ClientSectionHeader } from '../components/ClientSectionHeader'
import { ClientSectorCards } from '../components/ClientSectorCards'
import { ClientLogoGrid } from '../components/ClientLogoGrid'

const ClientPage = () => (
  <main className='w-full min-h-screen bg-background pt-28 pb-24 lg:pt-36'>
    <Wrapper className='flex flex-col gap-20 lg:gap-28'>
      <div className='flex flex-col gap-12'>
        <ClientPageTabs tabs={clientTabs} />

        <section id='tentang' className='scroll-mt-32'>
          <ClientIntro
            badge={clientIntro.badge}
            title={clientIntro.title}
            description={clientIntro.description}
            cta={clientIntro.cta}
          />
        </section>
      </div>

      <section id='sektor' className='flex scroll-mt-32 flex-col gap-10'>
        <ClientSectionHeader
          badge={clientSectorSection.badge}
          title={clientSectorSection.title}
          description={clientSectorSection.description}
        />

        <ClientSectorCards items={clientSectors} />
      </section>

      <section id='daftar-klien' className='flex scroll-mt-32 flex-col gap-10'>
        <ClientSectionHeader
          badge={clientLogoSection.badge}
          title={clientLogoSection.title}
          description={clientLogoSection.description}
        />

        <ClientLogoGrid logos={clientLogos} />
      </section>
    </Wrapper>
  </main>
)

export default ClientPage