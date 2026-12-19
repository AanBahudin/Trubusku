import { Quote } from 'lucide-react'
import type { Testimonial } from '../../data/testimonials'
import { TestimonialAvatar } from './TestimonialAvatar'

type TestimonialCardProps = {
  testimonial: Testimonial
}

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => (
  <figure className='flex h-full w-72 flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-background-card p-6 transition-shadow duration-300 hover:shadow-md lg:w-80'>
    <div className='flex flex-col gap-4'>
      <Quote className='h-6 w-6 fill-primary-100 stroke-primary-500' />

      <blockquote className='line-clamp-4 text-sm leading-relaxed text-text-body'>
        {testimonial.quote}
      </blockquote>
    </div>

    <figcaption className='flex items-center gap-3'>
      <TestimonialAvatar name={testimonial.name} src={testimonial.avatar} />

      <div className='flex flex-col'>
        <span className='text-sm font-semibold text-text-heading'>{testimonial.name}</span>
        <span className='text-xs text-text-muted'>{testimonial.role}</span>
      </div>
    </figcaption>
  </figure>
)