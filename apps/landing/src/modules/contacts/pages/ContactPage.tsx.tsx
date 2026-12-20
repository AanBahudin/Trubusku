import { Wrapper } from '@/shared/components'
import { contactPageContent } from '../data/contactPage'
import { ContactFormCard } from '../components/ContactFormCard'
import { ContactIntro } from '../components/ContactIntro'
import { ContactInfoList } from '../components/ContactInfoList'

const ContactPage = () => (
  <section className='w-full min-h-screen bg-background pt-28 pb-24 lg:pt-36'>
    <Wrapper className='grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start lg:gap-16'>
      <ContactFormCard />

      <div className='flex flex-col gap-10'>
        <ContactIntro
          badge={contactPageContent.badge}
          title={contactPageContent.title}
          description={contactPageContent.description}
        />

        <ContactInfoList items={contactPageContent.infoItems} />
      </div>
    </Wrapper>
  </section>
)

export default ContactPage