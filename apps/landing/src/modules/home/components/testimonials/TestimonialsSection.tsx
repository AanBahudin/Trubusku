import { Wrapper } from '@/shared/components'
import { testimonialRows, testimonialsContent } from '../../data/testimonials'
import { TestimonialsHeader } from './TestimonialsHeader'
import { TestimonialsMarquee } from './TestimonialsMarquee'

export const TestimonialsSection = () => (
  <section className='w-full bg-background py-20 lg:py-28'>
    <Wrapper className='flex flex-col gap-12'>
      <TestimonialsHeader
        badge={testimonialsContent.badge}
        title={testimonialsContent.title}
        cta={testimonialsContent.cta}
      />

      <div className='flex flex-col gap-4'>
        {testimonialRows.map((row) => (
          <TestimonialsMarquee key={row.id} items={row.items} direction={row.direction} />
        ))}
      </div>
    </Wrapper>
  </section>
)