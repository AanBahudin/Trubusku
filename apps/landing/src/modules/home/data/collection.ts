import { CreditCard, Headset, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'
import houseImage from '@/assets/images/House.jpeg'
import flowerImage from '@/assets/images/flower2.jpeg'

export type CollectionHighlight = {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

export type CollectionItem = {
  id: string
  title: string
  image: string
  to: string
  featured?: boolean
}

export const collectionHighlights: CollectionHighlight[] = [
  {
    id: 'garansi',
    icon: ShieldCheck,
    title: 'Garansi Produk',
    description: 'Perlindungan untuk setiap pembelian',
  },
  {
    id: 'pengiriman',
    icon: Truck,
    title: 'Pengiriman Nasional',
    description: 'Dikirim langsung ke lokasi Anda',
  },
  {
    id: 'konsultasi',
    icon: Headset,
    title: 'Konsultasi Ahli',
    description: 'Tim siap membantu setiap hari',
  },
  {
    id: 'pembayaran',
    icon: CreditCard,
    title: 'Pembayaran Fleksibel',
    description: 'Transfer dan cicilan tersedia',
  },
]

// Urutan array mengikuti posisi di grid: kiri atas, tengah (featured), kanan atas, kiri bawah, kanan bawah
// Nilai "to" memakai filter tanaman yang sudah ada di halaman produk
export const collectionItems: CollectionItem[] = [
  {
    id: 'tanaman-indoor',
    title: 'Tanaman Indoor',
    image: flowerImage,
    to: '/produk?tanaman=tanaman-indoor',
  },
  {
    id: 'tanaman-hias',
    title: 'Tanaman Hias',
    image: houseImage,
    to: '/produk?tanaman=tanaman-hias',
    featured: true,
  },
  {
    id: 'tanaman-gantung',
    title: 'Tanaman Gantung',
    image: houseImage,
    to: '/produk?tanaman=tanaman-gantung',
  },
  {
    id: 'anggrek',
    title: 'Anggrek',
    image: flowerImage,
    to: '/produk?tanaman=anggrek',
  },
  {
    id: 'tanaman-pelindung',
    title: 'Tanaman Pelindung',
    image: houseImage,
    to: '/produk?tanaman=tanaman-pelindung',
  },
]

export const collectionContent = {
  title: 'Pilih Tanaman Sesuai Karakter Ruang Anda',
  description:
    'Dari tanaman indoor untuk sudut ruangan hingga tanaman pelindung untuk halaman, setiap koleksi kami dipilih dalam kondisi sehat dan siap tumbuh.',
  cta: { label: 'Lihat Semua Tanaman', to: '/produk?tipe=tanaman' },
}