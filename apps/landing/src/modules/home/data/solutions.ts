import productImage from '@/assets/images/flower2.jpeg'

export type SolutionItem = {
  id: string
  title: string
  description: string
}

export const solutionItems: SolutionItem[] = [
  {
    id: 'koleksi-tanaman',
    title: 'Koleksi Tanaman Lengkap',
    description: 'Tanaman indoor, outdoor, dan tanaman hias dalam kondisi sehat dan siap ditanam.',
  },
  {
    id: 'batu-alam',
    title: 'Batu Alam Pilihan',
    description: 'Batu hias dan batu sungai untuk taman, kolam, hingga dekorasi ruangan.',
  },
  {
    id: 'pengiriman',
    title: 'Pengiriman Aman & Cepat',
    description: 'Setiap tanaman dan batu dikemas dengan rapi agar tiba dalam kondisi terbaik.',
  },
  {
    id: 'konsultasi',
    title: 'Konsultasi Penataan',
    description: 'Bantuan memilih tanaman dan batu yang sesuai dengan cahaya serta ruang Anda.',
  },
]

export const solutionsContent = {
  badge: 'Solusi Kami',
  title: 'Tanaman & Batu Alam untuk Setiap Ruang',
  description:
    'Dari tanaman hias hingga batu alam pilihan, kami membantu Anda menciptakan ruang hijau yang nyaman dan bernilai estetika.',
  image: productImage,
  imageAlt: 'Tanaman dan batu alam sebagai dekorasi ruang',
  stat: {
    value: 1200,
    suffix: '+',
    label: 'Tanaman & batu alam tersedia',
  },
}