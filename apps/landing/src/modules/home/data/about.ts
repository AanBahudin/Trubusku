export type AboutStat = {
  id: string
  value: number
  suffix: string
  label: string
}

export const aboutContent = {
  badge: 'Tentang Kami',
  title: 'Menghadirkan Tanaman dan Batu Alam untuk Setiap Ruang',
  paragraphs: [
    'Trubusku adalah toko tanaman, batu alam, dan perlengkapan taman yang berbasis di Cilegon, Banten. Sejak awal kami berfokus pada kualitas: setiap tanaman dipilih dalam kondisi sehat, dan setiap batu dipilih untuk keindahan serta ketahanannya.',
    'Kami juga melayani jasa landscaping, perawatan taman, dan penataan area untuk rumah, acara, hingga perusahaan. Tim kami mendampingi setiap tahap, dari konsultasi awal sampai hasil akhir terpasang.',
  ],
}

// Angka dan label hanya contoh, sesuaikan dengan data Trubusku yang sebenarnya
export const aboutStats: AboutStat[] = [
  { id: 'tahun', value: 8, suffix: '+', label: 'Tahun berpengalaman di bidang tanaman dan batu alam' },
  { id: 'mitra', value: 50, suffix: '+', label: 'Mitra perusahaan dan korporat yang kami layani' },
  { id: 'kota', value: 12, suffix: '+', label: 'Kota dan kabupaten yang sudah terlayani' },
  { id: 'tepat-waktu', value: 96, suffix: '%', label: 'Pengiriman pesanan yang tiba tepat waktu' },
]