import houseImage from '@/assets/images/House.jpeg'

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    id: 'layanan-landscaping',
    question: 'Apa saja yang termasuk dalam layanan landscaping?',
    answer:
      'Layanan kami mencakup survei lokasi, perencanaan konsep, pemilihan tanaman dan batu alam, hingga pengerjaan dan penataan akhir. Setiap tahap bisa disesuaikan dengan kebutuhan serta anggaran Anda.',
  },
  {
    id: 'tanaman-siap-tanam',
    question: 'Apakah tanaman yang dijual sudah siap ditanam?',
    answer:
      'Ya. Setiap tanaman dipilih dalam kondisi sehat dan diperiksa sebelum dikirim. Kami juga menyertakan panduan singkat agar tanaman tetap tumbuh optimal di rumah Anda.',
  },
  {
    id: 'memilih-batu-alam',
    question: 'Bagaimana cara memilih batu alam yang tepat?',
    answer:
      'Perhatikan tekstur, warna, dan ukuran yang sesuai dengan luas area serta gaya taman yang ingin Anda bangun. Tim kami dapat memberi rekomendasi setelah mengetahui kondisi lokasi Anda.',
  },
  {
    id: 'sewa-acara',
    question: 'Apakah tersedia layanan sewa tanaman untuk acara?',
    answer:
      'Tersedia. Kami melayani sewa tanaman dan dekorasi untuk pernikahan, acara kantor, hingga peluncuran produk. Pengantaran, penataan, dan pengambilan kembali sudah termasuk dalam layanan.',
  },
  {
    id: 'waktu-pengerjaan',
    question: 'Berapa lama proses pengiriman dan pengerjaan?',
    answer:
      'Pengiriman produk siap kirim umumnya membutuhkan 1 hingga 3 hari kerja, tergantung lokasi. Durasi proyek landscape disesuaikan dengan skala area dan akan disepakati sejak awal.',
  },
  {
    id: 'barang-tidak-sesuai',
    question: 'Bagaimana jika tanaman yang diterima tidak sesuai?',
    answer:
      'Hubungi kami maksimal 24 jam setelah barang diterima dengan melampirkan foto kondisi tanaman. Tim kami akan meninjau dan memberikan solusi, baik penggantian maupun pengembalian sesuai ketentuan.',
  },
]

export const faqContent = {
  watermark: 'F A Q',
  titleLead: 'Pertanyaan Anda layak',
  titleMuted: 'mendapat jawaban yang jelas.',
  description:
    'Berikut hal yang paling sering ditanyakan tentang produk, layanan, dan proses kerja kami. Belum menemukan jawaban? Tim kami siap membantu.',
  image: houseImage,
  imageAlt: 'Taman dengan tanaman hijau dan batu alam',
  caption: {
    title: 'Konsultasi langsung dengan ahli',
    description:
      'Belum yakin dengan pilihan Anda? Tim kami siap membantu memilih tanaman dan batu alam yang sesuai dengan cahaya serta kondisi ruang Anda.',
  },
}