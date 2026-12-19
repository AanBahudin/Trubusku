import productImage from '@/assets/images/House.jpeg'
import type { ProductDetail, RecommendedProduct } from '../types/types'

// Ganti dengan gambar produk asli. Satu item = satu thumbnail.
const galleryImages = Array.from({ length: 7 }, () => productImage)

export const productDetail: ProductDetail = {
  id: 'flexform-status-sofa',
  name: 'Flexform Status Sofa',
  rating: 4.7,
  reviews: '2.6k',
  price: 1499,
  originalPrice: 2500,
  description:
    "The Status Sofa's sleek silhouette is complemented by its impeccable upholstery, available in a range of luxurious fabrics and fine leathers. Its deep, generously padded cushions provide exceptional comfort, while the slim, subtly angled armrests add to its modern aesthetic.",
  images: galleryImages,
  colors: [
    { name: 'Charcoal', hex: '#374151' },
    { name: 'Amber', hex: '#F59E0B' },
    { name: 'Violet', hex: '#8B5CF6' },
    { name: 'Matt Black', hex: '#6B7280' },
  ],
}

export const recommendedProducts: RecommendedProduct[] = [
  { id: 'french-connection-sofa', title: 'French Connection Sofa', price: 1699 },
  { id: 'hughes-sleeper-sofa', title: 'Hughes Sleeper Sofa', price: 1799 },
  { id: 'casadeus-mauro-sofa', title: 'Casadeus Mauro Sofa', price: 2200 },
  { id: 'modani-sullivan-sofa', title: 'Modani Sullivan Sofa', price: 1899 },
]