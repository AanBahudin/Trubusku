import type { ServicesPageContent } from '../../data/servicesPage'
import { HighlightStatCard } from './HighlightStatCard'
import { HighlightMediaCard } from './HighlightMediaCard'
import { HighlightTagsCard } from './HighlightTagsCard'

type ServicesHighlightProps = {
  content: ServicesPageContent['highlight']
}

export const ServicesHighlight = ({ content }: ServicesHighlightProps) => (
  <section className='flex flex-col gap-12'>
    <header className='flex max-w-5xl flex-col items-start gap-6'>
      <span className='inline-flex items-center gap-2 rounded-full bg-highlight px-4 py-1.5 text-xs font-semibold text-primary-900'>
        <span className='h-1.5 w-1.5 rounded-full bg-primary-900' />
        {content.badge}
      </span>

      <h2 className='text-3xl font-medium leading-tight text-text-heading lg:text-5xl'>
        {content.leadText}{' '}
        <span className='mx-1 inline-block h-10 w-16 overflow-hidden rounded-full border border-slate-200 align-middle lg:h-14 lg:w-24'>
          <img
            src={content.inlineImage}
            alt=''
            draggable={false}
            className='h-full w-full object-cover'
          />
        </span>{' '}
        {content.trailText}
      </h2>
    </header>

    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5'>
      <HighlightStatCard
        label={content.stat.label}
        tag={content.stat.tag}
        value={content.stat.value}
        description={content.stat.description}
      />

      <HighlightMediaCard
        value={content.media.value}
        description={content.media.description}
        image={content.media.image}
      />

      <HighlightTagsCard
        title={content.tags.title}
        description={content.tags.description}
        tags={content.tags.items}
        cta={content.tags.cta}
      />
    </div>
  </section>
)