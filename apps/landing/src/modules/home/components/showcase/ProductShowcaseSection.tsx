import { Wrapper } from '@/shared/components'
import { productShowcaseCategories, productShowcaseContent } from '../../data/productShowcase'
import { ShowcaseCategory } from './ShowcaseCategory'

export const ProductShowcaseSection = () => (
  <section className='w-full bg-background py-20 lg:py-28'>
    <Wrapper className='flex flex-col gap-16'>
      <header className='flex flex-col items-start gap-4'>
        <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
          <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
          {productShowcaseContent.badge}
        </span>

        <h2 className='max-w-xl text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
          {productShowcaseContent.title}
        </h2>

        <p className='max-w-lg text-sm leading-relaxed text-text-body lg:text-base'>
          {productShowcaseContent.description}
        </p>
      </header>

      {productShowcaseCategories.map((category) => (
        <ShowcaseCategory key={category.id} category={category} />
      ))}
    </Wrapper>
  </section>
)