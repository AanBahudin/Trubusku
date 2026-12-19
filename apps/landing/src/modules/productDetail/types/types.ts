export type ProductColor = {
  name: string
  hex: string
}

export type ProductDetail = {
  id: string
  name: string
  rating: number
  reviews: string
  price: number
  originalPrice: number
  description: string
  images: string[]
  colors: ProductColor[]
}

export type RecommendedProduct = {
  id: string
  title: string
  price: number
}