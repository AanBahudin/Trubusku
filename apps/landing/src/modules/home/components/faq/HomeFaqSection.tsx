import { Wrapper } from '@/shared/components'
import { faqContent, faqItems } from '../../data/faq'
import { FaqHeader } from './FaqHeader'
import { FaqVisual } from './FaqVisual'
import { FaqAccordion } from './FaqAccordion'

export const HomeFaqSection = () => (
  <section className='relative w-full overflow-hidden bg-background py-20 lg:py-28'>
    <Wrapper className='flex flex-col gap-12'>
      <FaqHeader
        watermark={faqContent.watermark}
        titleLead={faqContent.titleLead}
        titleMuted={faqContent.titleMuted}
        description={faqContent.description}
      />

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-stretch lg:gap-10'>
        <FaqVisual
          src={faqContent.image}
          alt={faqContent.imageAlt}
          caption={faqContent.caption}
        />

        <FaqAccordion items={faqItems} />
      </div>
    </Wrapper>
  </section>
)