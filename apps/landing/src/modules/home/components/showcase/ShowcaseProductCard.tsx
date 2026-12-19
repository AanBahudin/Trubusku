import { Link } from 'react-router'
import type { ShowcaseProduct } from '../../data/productShowcase'

type ShowcaseProductCardProps = {
  product: ShowcaseProduct
}

const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

export const ShowcaseProductCard = ({ product }: ShowcaseProductCardProps) => (
  <Link
    to={`/produk/${product.id}`}
    className='group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-background-card transition-shadow duration-300 hover:shadow-md'
  >
    <div className='aspect-square overflow-hidden bg-secondary-50'>
      <img
        src={product.image}
        alt={product.title}
        draggable={false}
        className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
      />
    </div>

    <div className='flex flex-col gap-1 p-4'>
      <span className='text-xs text-text-muted'>{product.category}</span>
      <h4 className='line-clamp-1 text-sm font-semibold text-text-heading lg:text-base'>
        {product.title}
      </h4>
      <p className='text-sm font-medium text-primary-700'>{formatRupiah(product.price)}</p>
    </div>
  </Link>
)