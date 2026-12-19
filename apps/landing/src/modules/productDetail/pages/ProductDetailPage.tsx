import { Wrapper } from '@/shared/components'
import { productDetail, recommendedProducts } from '../data/productDetail'
import { ProductGallery } from '../components/ProductGallery'
import { ProductInfo } from '../components/ProductInfo'
import { RecommendedProducts } from '../components/RecommendedProducts'

const ProductDetailPage = () => {
  return (
    <main className='w-full min-h-screen bg-background pb-24'>
      <Wrapper className='pt-10 lg:pt-16'>
        <section className='grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12'>
          <ProductGallery images={productDetail.images} name={productDetail.name} />
          <ProductInfo product={productDetail} />
        </section>

        <RecommendedProducts products={recommendedProducts} />
      </Wrapper>
    </main>
  )
}

export default ProductDetailPage