import { Wrapper } from '@/shared/components'
import { contactContent } from '../../data/contact'
import { ContactMap } from './ContactMap'
import { ContactDetails } from './ContactDetails'

export const ContactSection = () => (
  <section className='w-full bg-background py-20 lg:py-28'>
    <Wrapper className='rounded-3xl border border-slate-200 bg-background-card p-4 lg:p-6'>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-10'>
        <ContactMap
          lat={contactContent.location.lat}
          lng={contactContent.location.lng}
          title={contactContent.location.title}
          url={contactContent.location.url}
        />

        <div className='flex items-center py-4 lg:py-8'>
          <ContactDetails content={contactContent} />
        </div>
      </div>
    </Wrapper>
  </section>
)