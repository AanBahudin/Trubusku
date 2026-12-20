export type GalleryPhoto = {
  id: string
  src: string
  alt: string
  title: string
  category: string
  // Rasio lebar : tinggi foto asli, misalnya 0.8 untuk potret dan 1.5 untuk landscape
  ratio: number
}

export type GalleryPageResult = {
  items: GalleryPhoto[]
  hasMore: boolean
}