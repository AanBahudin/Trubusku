import houseImage from '@/assets/images/House.jpeg'
import flowerImage from '@/assets/images/flower2.jpeg'

export type ServiceSpace = {
  id: string
  title: string
  description: string
  cta: string
  to: string
  image: string
  wide?: boolean
}

export type ServiceListItem = {
  id: string
  title: string
  description: string
  cta: string
  to: string
  image: string
}

// Ganti image dengan foto layanan asli
export const spaceItems: ServiceSpace[] = [
  {
    id: 'komersial',
    title: 'Area Komersial',
    description: 'Kantor, lobi, dan ruang usaha dengan penataan tanaman yang segar dan terawat.',
    cta: 'Lihat Pilihan',
    to: '/produk?tipe=tanaman',
    image: houseImage,
  },
  {
    id: 'publik',
    title: 'Ruang Publik',
    description: 'Taman kota, area umum, dan fasilitas layanan masyarakat yang tetap hijau sepanjang tahun.',
    cta: 'Lihat Pilihan',
    to: '/produk',
    image: flowerImage,
  },
  {
    id: 'hunian',
    title: 'Hunian Pribadi',
    description: 'Teras, taman belakang, dan balkon dengan sentuhan alami untuk kenyamanan keluarga.',
    cta: 'Lihat Pilihan',
    to: '/produk?tipe=perlengkapan-taman',
    image: houseImage,
    wide: true,
  },
]

export const serviceListItems: ServiceListItem[] = [
  {
    id: 'landscaping',
    title: 'Landscaping',
    description: 'Perencanaan konsep taman yang memadukan tanaman, batu alam, dan elemen dekoratif sesuai karakter lahan Anda.',
    cta: 'Pelajari',
    to: '/kontak',
    image: houseImage,
  },
  {
    id: 'perawatan-taman',
    title: 'Perawatan Taman',
    description: 'Kunjungan rutin untuk menjaga kesehatan tanaman, kebersihan area hijau, dan keindahan taman.',
    cta: 'Pelajari',
    to: '/kontak',
    image: flowerImage,
  },
  {
    id: 'rental',
    title: 'Rental Tanaman',
    description: 'Sewa tanaman hias untuk acara, dekorasi, atau kebutuhan proyek yang bersifat sementara.',
    cta: 'Pelajari',
    to: '/produk',
    image: houseImage,
  },
  {
    id: 'bouquet',
    title: 'Bouquet',
    description: 'Rangkaian bunga segar yang dirangkai dengan tangan untuk pernikahan, ucapan, dan momen spesial.',
    cta: 'Pelajari',
    to: '/produk',
    image: flowerImage,
  },
  {
    id: 'kolam',
    title: 'Kolam Taman',
    description: 'Desain dan pembuatan kolam dengan batu alam serta tanaman air yang menyegarkan area Anda.',
    cta: 'Pelajari',
    to: '/kontak',
    image: houseImage,
  },
  {
    id: 'batu-alam',
    title: 'Batu Alam',
    description: 'Pilihan batu alam untuk jalur taman, dinding, hingga dekorasi ruangan dengan nuansa alami.',
    cta: 'Pelajari',
    to: '/produk?tipe=material-dekorasi',
    image: flowerImage,
  },
]

export const servicesPageContent = {
  about: {
    badge: 'Tentang Layanan Kami',
    title: 'Merawat keindahan alam di setiap sudut ruang Anda',
    paragraphs: [
      'Trubusku berawal dari satu tujuan sederhana: menghadirkan tanaman, batu alam, dan layanan landscaping yang rapi, sehat, dan bisa diandalkan.',
      'Dari perawatan taman rutin hingga penataan area komersial, setiap pekerjaan kami kerjakan dengan perhatian pada detail dan hasil yang bertahan lama.',
    ],
    image: houseImage,
    imageAlt: 'Taman yang dirawat tim Trubusku',
    caption: {
      title: 'Melayani Cilegon dan sekitarnya',
      description: 'Survei lokasi, perencanaan, hingga pengerjaan dilakukan langsung oleh tim kami.',
    },
    primaryCta: { label: 'Konsultasi Gratis', to: '/kontak' },
    secondaryCta: { label: 'Chat via WhatsApp' },
  },

  spaces: {
    badge: 'Solusi per Ruang',
    title: 'Hijau yang disesuaikan dengan fungsi setiap ruang',
    description:
      'Setiap lokasi punya kebutuhan berbeda. Kami mulai dari karakter ruang, lalu memilih tanaman dan material yang tepat.',
  },

  list: {
    badge: 'Daftar Layanan',
    titleLead: 'Semua yang dibutuhkan',
    titleMuted: 'taman Anda',
    description:
      'Dari perencanaan hingga perawatan, kami menangani setiap tahap dengan satu tim yang sama.',
  },

  highlight: {
    badge: 'Komitmen Kami',
    leadText: 'Kami hadir menciptakan perubahan positif',
    inlineImage: flowerImage,
    trailText: 'untuk ruang hijau yang lebih sehat dan lestari di sekitar Anda.',
    stat: {
      label: 'Tingkat Kepuasan Klien',
      tag: 'Performa',
      value: '97%',
      description: 'Setiap pekerjaan kami evaluasi bersama klien agar hasil akhirnya sesuai harapan.',
    },
    media: {
      value: '250+',
      description: 'Taman dan area hijau yang kami rawat secara rutin setiap bulannya.',
      image: houseImage,
    },
    tags: {
      title: 'Hal yang Kami Kerjakan Terbaik',
      description: 'Dari tanaman hingga batu alam, kami menjaga kualitas di setiap tahap pekerjaan.',
      items: ['TamanAsri', 'BatuAlam', 'TanamanSehat', 'LandscapeCilegon'],
      cta: { label: 'Dapatkan Penawaran Gratis', to: '/kontak' },
    },
  },
}

export type ServicesPageContent = typeof servicesPageContent