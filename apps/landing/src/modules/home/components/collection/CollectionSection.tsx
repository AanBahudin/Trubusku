import { Wrapper } from '@/shared/components'
import { collectionContent, collectionHighlights, collectionItems } from '../../data/collection'
import { CollectionHighlights } from './CollectionHighlights'
import { CollectionHeader } from './CollectionHeader'
import { CollectionBentoGrid } from './CollectionBentoGrid'
import { CollectionActions } from './CollectionActions'

export const CollectionSection = () => (
  <section className='w-full bg-background py-20 lg:py-28'>
    <Wrapper className='flex flex-col gap-12'>
      <CollectionHighlights items={collectionHighlights} />

      <CollectionHeader
        title={collectionContent.title}
        description={collectionContent.description}
      />

      <CollectionBentoGrid items={collectionItems} />

      <CollectionActions cta={collectionContent.cta} />
    </Wrapper>
  </section>
)