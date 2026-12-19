import houseImage from '@/assets/images/House.jpeg'
import flowerImage from '@/assets/images/flower2.jpeg'
import type { MarqueeDirection } from '@/shared/components/MarqueeRow'

export type GalleryRatio = 'portrait' | 'square' | 'landscape'

export type GalleryItem = {
  id: string
  image: string
  title: string
  category: string
  ratio: GalleryRatio
}

export type GalleryRow = {
  id: string
  direction: MarqueeDirection
  items: GalleryItem[]
}

// Ganti image dengan foto galeri asli. ratio menentukan lebar card.
export const galleryRows: GalleryRow[] = [
  {
    id: 'row-1',
    direction: 'ltr',
    items: [
      { id: 'taman-belakang', image: houseImage, title: 'Taman Belakang Rumah', category: 'Landscape', ratio: 'landscape' },
      { id: 'rangkaian-bouquet', image: flowerImage, title: 'Rangkaian Bouquet', category: 'Bouquet', ratio: 'portrait' },
      { id: 'kolam-batu', image: houseImage, title: 'Kolam Batu Alam', category: 'Kolam', ratio: 'square' },
      { id: 'teras-hijau', image: flowerImage, title: 'Teras Hijau', category: 'Perawatan Taman', ratio: 'square' },
      { id: 'jalur-batu', image: houseImage, title: 'Jalur Batu Taman', category: 'Batu Alam', ratio: 'portrait' },
      { id: 'hampers-tanaman', image: flowerImage, title: 'Hampers Tanaman', category: 'Hampers', ratio: 'landscape' },
    ],
  },
  {
    id: 'row-2',
    direction: 'rtl',
    items: [
      { id: 'area-kantor', image: houseImage, title: 'Area Outdoor Kantor', category: 'Landscape', ratio: 'square' },
      { id: 'pot-keramik', image: flowerImage, title: 'Pot Keramik Teras', category: 'Pot', ratio: 'portrait' },
      { id: 'dekorasi-pernikahan', image: flowerImage, title: 'Dekorasi Pernikahan', category: 'Rental', ratio: 'landscape' },
      { id: 'sudut-batu', image: houseImage, title: 'Sudut Batu Alam', category: 'Batu Alam', ratio: 'square' },
      { id: 'perawatan-kantor', image: houseImage, title: 'Perawatan Taman Kantor', category: 'Perawatan Taman', ratio: 'landscape' },
      { id: 'bouquet-lamaran', image: flowerImage, title: 'Bouquet Lamaran', category: 'Bouquet', ratio: 'portrait' },
    ],
  },
]

export const galleryContent = {
  badge: 'Galeri',
  title: 'Sekilas Hasil Karya Kami',
  description:
    'Potret taman, rangkaian bunga, dan penataan batu alam dari berbagai proyek dan pesanan pelanggan kami.',
  cta: { label: 'Lihat Galeri Lengkap', to: '/galeri' },
}