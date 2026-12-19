import { BadgePercent, CalendarCheck, Handshake, ShieldCheck, type LucideIcon } from 'lucide-react'

export type CorporateBenefit = {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

export const corporateBenefits: CorporateBenefit[] = [
  {
    id: 'kerja-sama-transparan',
    icon: ShieldCheck,
    title: 'Kerja Sama Transparan',
    description: 'Skema kontrak dan biaya yang jelas sejak awal, tanpa biaya tersembunyi.',
  },
  {
    id: 'jadwal-rutin',
    icon: CalendarCheck,
    title: 'Jadwal Perawatan Rutin',
    description: 'Kunjungan terjadwal untuk menjaga tanaman tetap sehat setiap bulannya.',
  },
  {
    id: 'harga-korporat',
    icon: BadgePercent,
    title: 'Harga Khusus Korporat',
    description: 'Potongan harga untuk pembelian dalam jumlah besar dan kontrak jangka panjang.',
  },
  {
    id: 'account-manager',
    icon: Handshake,
    title: 'Account Manager Khusus',
    description: 'Satu penanggung jawab yang memantau kebutuhan dan progres proyek Anda.',
  },
]

export const corporateContent = {
  eyebrow: 'Untuk Perusahaan',
  title: 'Percantik Lingkungan Kerja, Tingkatkan Produktivitas Perusahaan',
  description:
    'Tanaman dan elemen alami terbukti membuat suasana kerja lebih segar dan nyaman. Kami membantu perusahaan merancang dan merawat area hijau, dari lobi hingga ruang terbuka.',
  cta: { label: 'Jalin Kemitraan', to: '/kontak' },
}