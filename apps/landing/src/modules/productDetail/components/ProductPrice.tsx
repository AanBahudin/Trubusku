type ProductPriceProps = {
  price: number
  originalPrice: number
}

const formatPrice = (value: number) => `$${value.toLocaleString('en-US')}`

export const ProductPrice = ({ price, originalPrice }: ProductPriceProps) => (
  <div className='flex items-baseline gap-3'>
    <span className='text-lg text-text-muted line-through'>{formatPrice(originalPrice)}</span>
    <span className='text-2xl font-bold text-text-heading lg:text-3xl'>{formatPrice(price)}</span>
  </div>
)