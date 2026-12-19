import houseImage from '@/assets/images/House.jpeg'
import flowerImage from '@/assets/images/flower2.jpeg'

export type ProjectGalleryItem = {
  id: string
  image: string
  title: string
  category: string
}

export type ProjectStat = {
  id: string
  value: number
  suffix: string
  label: string
}

export type ProjectsContent = {
  badge: string
  title: string
  description: string
  stats: ProjectStat[]
  cta: { label: string; to: string }
}

// Ganti image dengan foto proyek asli
export const projectGallery: ProjectGalleryItem[] = [
  { id: 'taman-belakang', image: houseImage, title: 'Taman Belakang Rumah', category: 'Landscape' },
  { id: 'teras-hijau', image: flowerImage, title: 'Teras Hijau', category: 'Perawatan Taman' },
  { id: 'taman-kolam', image: flowerImage, title: 'Taman Kolam Batu', category: 'Kolam' },
  { id: 'area-kantor', image: houseImage, title: 'Area Outdoor Kantor', category: 'Landscape' },
]

export const projectsContent: ProjectsContent = {
  badge: 'Proyek Kami',
  title: 'Intip Hasil Karya Landscape Kami',
  description:
    'Setiap proyek dirancang sesuai karakter ruang dan kebutuhan klien, dari taman rumah hingga area terbuka perusahaan. Berikut sebagian hasil yang sudah kami wujudkan.',
  stats: [
    { id: 'proyek', value: 43, suffix: '+', label: 'Proyek selesai' },
    { id: 'klien', value: 21, suffix: '+', label: 'Klien terpercaya' },
  ],
  cta: { label: 'Lihat Proyek', to: '/portfolio' },
}