import { Wrapper } from '@/shared/components'
import { corporateBenefits, corporateContent } from '../../data/corporate'
import { CorporateIntro } from './CorporateIntro'
import { CorporateBenefitsGrid } from './CorporateBenefitsGrid'

export const CorporateSection = () => (
  <section className='w-full py-20 lg:py-28'>
    <Wrapper className='rounded-3xl border border-slate-200 bg-background p-6 lg:p-12'>
      <div className='grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16'>
        <CorporateIntro
          eyebrow={corporateContent.eyebrow}
          title={corporateContent.title}
          description={corporateContent.description}
          cta={corporateContent.cta}
        />

        <CorporateBenefitsGrid items={corporateBenefits} />
      </div>
    </Wrapper>
  </section>
)