import houseImage from '@/assets/images/House.jpeg'
import flowerImage from '@/assets/images/flower2.jpeg'

export type ProjectStatus = 'completed' | 'ongoing'

export type Project = {
  id: string
  company: {
    name: string
    logo?: string
  }
  dateLabel: string
  status: ProjectStatus
  title: string
  description: string
  tags: string[]
  duration: string
  location: string
  image: string
  gallery: string[]
  fullDescription: string
  scope: string[]
}

export const projectStatusLabel: Record<ProjectStatus, string> = {
  completed: 'Completed',
  ongoing: 'Ongoing',
}

export const projectsContent = {
  badge: 'Portofolio',
  title: 'Proyek Landscape yang Telah Kami Wujudkan',
  description:
    'Setiap proyek dikerjakan dengan perencanaan matang, mulai dari penataan lanskap hingga pemilihan tanaman yang sesuai dengan kondisi lokasi.',
  detailLabel: 'Lihat Detail',
  consult: { label: 'Konsultasi Proyek Serupa', to: '/kontak' },
  stats: { duration: 'Durasi', location: 'Lokasi', date: 'Tanggal' },
  scopeTitle: 'Ruang Lingkup Pekerjaan',
}

// Data mengikuti screenshot. Ketiga item memakai data yang sama agar layout bisa dicek.
// Ganti dengan proyek berikutnya saat data sudah tersedia.
const baseProject: Omit<Project, 'id'> = {
  company: { name: 'Landscape Styling' },
  dateLabel: '08 Mar. 2026',
  status: 'completed',
  title: 'PLTU Suralaya Main Garden',
  description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  tags: ['Landscape', 'Garden', 'Planting'],
  duration: '20 Days',
  location: 'Cilegon, Merak',
  image: houseImage,
  gallery: [houseImage, flowerImage, houseImage, flowerImage],
  fullDescription:
    'Taman utama PLTU Suralaya dirancang sebagai ruang hijau yang menyejukkan area kerja. Penataan jalur batu, area duduk, dan kombinasi tanaman peneduh menghadirkan suasana yang nyaman bagi karyawan dan tamu.',
  scope: [
    'Penataan lanskap dan jalur batu alam',
    'Penanaman pohon peneduh dan tanaman hias',
    'Pemasangan area duduk dan elemen dekoratif',
    'Perawatan rutin pada masa awal pertumbuhan',
  ],
}

export const projects: Project[] = [
  { id: 'pltu-suralaya-main-garden', ...baseProject },
  { id: 'pltu-suralaya-main-garden-2', ...baseProject },
  { id: 'pltu-suralaya-main-garden-3', ...baseProject },
]