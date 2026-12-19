import type { RefObject, UIEvent } from 'react'
import type { ShowcaseProduct } from '../../data/productShowcase'
import { ShowcaseProductCard } from './ShowcaseProductCard'

type ShowcaseRowProps = {
  products: ShowcaseProduct[]
  listRef: RefObject<HTMLUListElement | null>
  onScroll: (event: UIEvent<HTMLUListElement>) => void
}

export const ShowcaseRow = ({ products, listRef, onScroll }: ShowcaseRowProps) => (
  <ul
    ref={listRef}
    onScroll={onScroll}
    className='no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1'
  >
    {products.map((product) => (
      <li key={product.id} className='w-44 shrink-0 snap-start lg:w-56'>
        <ShowcaseProductCard product={product} />
      </li>
    ))}
  </ul>
)