import { Wrapper } from '@/shared/components'
import { MarqueeRow } from '@/shared/components'
import { galleryContent, galleryRows } from '../../data/gallery'
import { GalleryHeader } from './GalleryHeader'
import { GalleryTile } from './GalleryTile'
import { GalleryActions } from './GalleryActions'

export const GallerySection = () => (
  <section className='w-full bg-background py-20 lg:py-28'>
    <Wrapper className='flex flex-col gap-12'>
      <GalleryHeader
        badge={galleryContent.badge}
        title={galleryContent.title}
        description={galleryContent.description}
      />

      <div className='flex flex-col gap-4'>
        {galleryRows.map((row) => (
          <MarqueeRow
            key={row.id}
            items={row.items}
            direction={row.direction}
            getKey={(item) => item.id}
            renderItem={(item) => <GalleryTile item={item} />}
          />
        ))}
      </div>

      <GalleryActions cta={galleryContent.cta} />
    </Wrapper>
  </section>
)