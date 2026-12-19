import { Wrapper } from '@/shared/components'
import { featureItems, featureStats, featuresContent } from '../../data/features'
import { FeaturesIntro } from './FeaturesIntro'
import { FeaturesStats } from './FeaturesStats'
import { FeaturesVisual } from './FeaturesVisual'
import { FeaturesGrid } from './FeaturesGrid'

export const FeaturesSection = () => (
  <section className='w-full bg-background py-20 lg:py-28'>
    <Wrapper className='grid grid-cols-1 gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16'>
      <div className='flex flex-col justify-between gap-12'>
        <FeaturesIntro
          badge={featuresContent.badge}
          titleLead={featuresContent.titleLead}
          titleMuted={featuresContent.titleMuted}
          description={featuresContent.description}
          cta={featuresContent.cta}
        />
        <FeaturesStats stats={featureStats} />
      </div>

      <div className='flex flex-col gap-10'>
        <FeaturesVisual src={featuresContent.image} alt={featuresContent.imageAlt} />
        <FeaturesGrid items={featureItems} />
      </div>
    </Wrapper>
  </section>
)