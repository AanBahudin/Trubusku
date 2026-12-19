import { Flower2, Package, Scissors, Trees, Waves, type LucideIcon } from 'lucide-react'
import houseImage from '@/assets/images/House.jpeg'
import flowerImage from '@/assets/images/flower2.jpeg'

export type ServiceItem = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  image: string
}

// Ganti image dengan foto layanan Anda
export const serviceItems: ServiceItem[] = [
  {
    id: 'landscape',
    title: 'Landscape',
    description:
      'Menciptakan konsep taman yang harmonis dengan kombinasi tanaman, batu alam, dan elemen landscape yang menarik.',
    icon: Trees,
    image: houseImage,
  },
  {
    id: 'rental',
    title: 'Rental',
    description:
      'Sewa tanaman hias dan batu alam untuk acara, dekorasi, atau kebutuhan proyek sementara.',
    icon: Package,
    image: flowerImage,
  },
  {
    id: 'bouquet',
    title: 'Bouquet',
    description:
      'Rangkaian bunga segar yang dirangkai dengan tangan untuk pernikahan, ucapan, dan setiap momen spesial.',
    icon: Flower2,
    image: flowerImage,
  },
  {
    id: 'kolam',
    title: 'Kolam',
    description:
      'Desain dan pembuatan kolam taman dengan batu alam dan tanaman air yang menyegarkan area Anda.',
    icon: Waves,
    image: houseImage,
  },
  {
    id: 'perawatan-taman',
    title: 'Perawatan Taman',
    description:
      'Perawatan rutin untuk menjaga tanaman tetap sehat, area hijau tetap bersih, dan taman tetap indah.',
    icon: Scissors,
    image: flowerImage,
  },
]

export const servicesContent = {
  badge: 'Layanan Kami',
  titleLead: 'Jelajahi Layanan Kami',
  titleMuted: 'yang Beragam',
  cta: {
    primary: { label: 'Hubungi Kami', to: '/kontak' },
    secondary: { label: 'Lihat Semua Layanan', to: '/layanan' },
  },
}