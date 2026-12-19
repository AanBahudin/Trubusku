import { Link } from 'react-router'
import HomeProductCard from '@/modules/home/components/HomeProductCard'
import type { RecommendedProduct } from '@/modules/productDetail/types/types'

type RecommendedProductsProps = {
  products: RecommendedProduct[]
}

export const RecommendedProducts = ({ products }: RecommendedProductsProps) => (
  <section className='mt-16 lg:mt-24'>
    <h2 className='mb-6 text-2xl font-semibold text-text-heading lg:text-3xl'>
      Recommended for You
    </h2>

    <ul className='grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-4 lg:grid-cols-4'>
      {products.map((product) => (
        <li key={product.id}>
          <Link to={`/produk/${product.id}`} className='block'>
            <HomeProductCard title={product.title} price={product.price} />
          </Link>
        </li>
      ))}
    </ul>
  </section>
)