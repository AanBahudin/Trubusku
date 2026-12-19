import { useHorizontalScroll } from '@/shared/hooks/useHorizontalScroll'
import type { ShowcaseCategoryData } from '../../data/productShowcase'
import { ShowcaseCategoryHeader } from './ShowcaseCategoryHeader'
import { ShowcaseRow } from './ShowcaseRow'

type ShowcaseCategoryProps = {
  category: ShowcaseCategoryData
}

export const ShowcaseCategory = ({ category }: ShowcaseCategoryProps) => {
  const row = useHorizontalScroll<HTMLUListElement>()

  return (
    <div className='flex flex-col gap-5'>
      <ShowcaseCategoryHeader
        title={category.title}
        href={category.href}
        canScrollPrev={row.canScrollPrev}
        canScrollNext={row.canScrollNext}
        onPrev={row.scrollPrev}
        onNext={row.scrollNext}
      />

      <ShowcaseRow
        listRef={row.ref}
        onScroll={row.onScroll}
        products={category.products}
      />
    </div>
  )
}