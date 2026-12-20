import { Wrapper } from '@/shared/components'
import { MarqueeRow } from '@/shared/components'
import { clientRows, clientsContent } from '../../data/clients'
import { ClientsHeader } from './ClientsHeader'
import { ClientLogoCard } from './ClientLogoCard'

export const ClientsSection = () => (
  <section className='w-full bg-background py-20 lg:py-28'>
    <Wrapper className='flex flex-col gap-12'>
      <ClientsHeader
        badge={clientsContent.badge}
        title={clientsContent.title}
        description={clientsContent.description}
      />

      <div className='flex flex-col gap-6'>
        {clientRows.map((row) => (
          <MarqueeRow
            key={row.id}
            items={row.items}
            direction={row.direction}
            getKey={(src) => src}
            renderItem={(src) => <ClientLogoCard src={src} />}
          />
        ))}
      </div>
    </Wrapper>
  </section>
)