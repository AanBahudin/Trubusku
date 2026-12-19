import { Gem, Percent, Sprout, Trees, type LucideIcon } from 'lucide-react'
import heroImage from '@/assets/images/House.jpeg'

export type FeatureItem = {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

export type FeatureStat = {
  id: string
  label: string
  value: number
  suffix: string
}

export const featureItems: FeatureItem[] = [
  {
    id: 'perawatan-taman',
    icon: Sprout,
    title: 'Perawatan Taman Profesional',
    description:
      'Perawatan rutin untuk menjaga tanaman tetap sehat, area hijau tetap bersih, dan taman Anda tetap indah sepanjang waktu.',
  },
  {
    id: 'landscaping',
    icon: Trees,
    title: 'Landscaping',
    description:
      'Menciptakan konsep taman yang harmonis dengan kombinasi tanaman, batu alam, dan pilihan gaya yang beragam sesuai keinginan Anda.',
  },
  {
    id: 'batu-alam',
    icon: Gem,
    title: 'Sewa & Perencanaan Batu Alam',
    description:
      'Pilihan batu alam berkualitas untuk mempercantik taman, kolam, dan area outdoor dengan nuansa alami yang modern.',
  },
  {
    id: 'harga',
    icon: Percent,
    title: 'Harga Terjangkau',
    description:
      'Harga kompetitif dengan hasil terbaik untuk taman Anda. Pilihan yang tepat untuk setiap anggaran.',
  },
]

export const featureStats: FeatureStat[] = [
  { id: 'proyek', label: 'Proyek landscaping selesai', value: 120, suffix: '+' },
  { id: 'klien', label: 'Klien yang puas', value: 300, suffix: '+' },
  { id: 'tim', label: 'Ahli tanaman & landscape', value: 15, suffix: '+' },
]

export const featuresContent = {
  badge: 'Solusi Hijau Terbaik Untuk Anda',
  titleLead: 'Kami Hadir Menghadirkan',
  titleMuted: 'Keindahan Alam di Setiap Ruang',
  description:
    'Dari perawatan rutin hingga desain landscape, tim kami siap menghadirkan keindahan alam di rumah, kantor, maupun area usaha Anda.',
  cta: { label: 'Konsultasi Gratis', to: '/kontak' },
  image: heroImage,
  imageAlt: 'Taman dengan tanaman dan batu alam',
}