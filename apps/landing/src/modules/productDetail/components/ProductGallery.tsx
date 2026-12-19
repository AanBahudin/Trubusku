import { useState } from 'react'
import { ProductMainImage } from './ProductMainImage'
import { ProductThumbnails } from './ProductThumbnails'

type ProductGalleryProps = {
  images: string[]
  name: string
}

export const ProductGallery = ({ images, name }: ProductGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className='flex flex-col gap-3'>
      <ProductMainImage src={images[activeIndex]} alt={name} />
      <ProductThumbnails images={images} activeIndex={activeIndex} onSelect={setActiveIndex} />
    </div>
  )
}