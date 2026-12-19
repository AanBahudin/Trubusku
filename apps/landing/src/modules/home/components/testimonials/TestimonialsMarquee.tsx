import { cn } from '@/lib/utils'
import type { Testimonial, TestimonialDirection } from '../../data/testimonials'
import { TestimonialCard } from './TestimonialCard'

type TestimonialsMarqueeProps = {
  items: Testimonial[]
  direction: TestimonialDirection
}

const animationClass: Record<TestimonialDirection, string> = {
  ltr: 'animate-marquee-ltr',
  rtl: 'animate-marquee-rtl',
}

export const TestimonialsMarquee = ({ items, direction }: TestimonialsMarqueeProps) => {
  // Setiap grup membawa padding kanan sebesar gap, sehingga geser -50% pas dengan lebar satu grup
  const renderGroup = (hidden: boolean) => (
    <ul aria-hidden={hidden} className='flex shrink-0 gap-4 pr-4'>
      {items.map((item) => (
        <li key={item.id} className='h-full shrink-0'>
          <TestimonialCard testimonial={item} />
        </li>
      ))}
    </ul>
  )

  return (
    <div className='group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]'>
      <div
        className={cn(
          'flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none',
          animationClass[direction]
        )}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  )
}