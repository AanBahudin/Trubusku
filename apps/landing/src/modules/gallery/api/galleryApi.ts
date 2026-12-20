import houseImage from '@/assets/images/House.jpeg'
import flowerImage from '@/assets/images/flower2.jpeg'
import type { GalleryPageResult, GalleryPhoto } from '../types'

// Data contoh: 36 foto dengan rasio beragam. Hapus bagian ini saat API sudah siap.
const sampleRatios = [0.8, 1.5, 1, 0.66, 1.33, 0.75]
const categories = ['Landscape', 'Bouquet', 'Kolam', 'Batu Alam', 'Tanaman']

const samplePhotos: GalleryPhoto[] = Array.from({ length: 36 }, (_, index) => {
  const number = index + 1
  return {
    id: `foto-${number}`,
    src: index % 2 === 0 ? houseImage : flowerImage,
    alt: `Foto galeri ${number}`,
    title: `Foto ${number}`,
    category: categories[index % categories.length],
    ratio: sampleRatios[index % sampleRatios.length],
  }
})

// Ganti isi fungsi ini dengan request ke backend, misalnya GET /api/gallery?page=&limit=
// Fungsi harus reject jika request gagal.
export const fetchGalleryPage = (page: number, pageSize: number): Promise<GalleryPageResult> =>
  new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * pageSize
      resolve({
        items: samplePhotos.slice(start, start + pageSize),
        hasMore: start + pageSize < samplePhotos.length,
      })
    }, 700)
  })