import { Building2, Factory, Landmark, type LucideIcon } from 'lucide-react'
import { logos } from '@/assets/images/logos'

export type ClientTab = {
  id: string
  label: string
}

export type ClientSector = {
  id: string
  icon: LucideIcon
  title: string
  description: string
  highlight?: boolean
}

export const clientTabs: ClientTab[] = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'sektor', label: 'Sektor' },
  { id: 'daftar-klien', label: 'Daftar Klien' },
]

export const clientIntro = {
  badge: 'Klien Kami',
  title: 'Tumbuh bersama perusahaan dan instansi yang mempercayai kami',
  description:
    'Sejak awal, kami melayani berbagai perusahaan, lembaga keuangan, dan instansi dalam menghadirkan tanaman, batu alam, serta penataan landscape di lingkungan kerja mereka. Setiap kerja sama dibangun di atas kualitas, ketepatan waktu, dan kepercayaan jangka panjang.',
  cta: { label: 'Jadi Klien Kami', to: '/kontak' },
}

export const clientSectorSection = {
  badge: 'Sektor',
  title: 'Kebutuhan hijau untuk setiap jenis sektor',
  description:
    'Solusi kami disesuaikan dengan karakter ruang dan kebutuhan operasional, mulai dari kawasan industri hingga layanan publik.',
}

export const clientSectors: ClientSector[] = [
  {
    id: 'industri',
    icon: Factory,
    title: 'Industri & Energi',
    description:
      'Penataan area terbuka, lobi, dan lingkungan kerja untuk perusahaan manufaktur, energi, dan kawasan industri.',
    highlight: true,
  },
  {
    id: 'keuangan',
    icon: Landmark,
    title: 'Perbankan & Keuangan',
    description:
      'Tanaman hias dan batu alam untuk kantor cabang, ruang tunggu, dan area publik yang ingin tampil lebih menenangkan.',
  },
  {
    id: 'instansi',
    icon: Building2,
    title: 'Instansi & Layanan Publik',
    description:
      'Perawatan taman rutin, hampers, dan dekorasi untuk kegiatan serta fasilitas layanan masyarakat.',
  },
]

export const clientLogoSection = {
  badge: 'Daftar Klien',
  title: 'Mitra yang sudah bekerja sama dengan kami',
  description: 'Berikut logo perusahaan dan instansi yang telah menggunakan layanan kami.',
}

export const clientLogos: string[] = logos