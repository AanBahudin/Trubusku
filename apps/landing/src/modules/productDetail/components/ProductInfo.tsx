import { useState } from 'react'
import type { ProductDetail } from '@/modules/productDetail/types/types'
import { ProductQuickActions } from './ProductQuickActions'
import { ProductRating } from './ProductRating'
import { ProductPrice } from './ProductPrice'
import { ProductDescription } from './ProductDescription'
import { ProductColorPicker } from './ProductColorPicker'
import { ProductCTA } from './ProductCTA'

type ProductInfoProps = {
  product: ProductDetail
}

export const ProductInfo = ({ product }: ProductInfoProps) => {
  const [colorIndex, setColorIndex] = useState(0)

  return (
    <div className='flex flex-col gap-5'>
      <ProductQuickActions />

      <h1 className='text-2xl font-semibold text-text-heading lg:text-3xl'>{product.name}</h1>

      <ProductRating rating={product.rating} reviews={product.reviews} />
      <ProductPrice price={product.price} originalPrice={product.originalPrice} />
      <ProductDescription text={product.description} />

      <ProductColorPicker
        colors={product.colors}
        selectedIndex={colorIndex}
        onSelect={setColorIndex}
      />

      <ProductCTA />
    </div>
  )
}