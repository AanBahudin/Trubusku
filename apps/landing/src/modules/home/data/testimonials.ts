export type TestimonialDirection = 'ltr' | 'rtl'

export type Testimonial = {
  id: string
  name: string
  role: string
  quote: string
  avatar?: string
}

export type TestimonialRow = {
  id: string
  direction: TestimonialDirection
  items: Testimonial[]
}

export const testimonialsContent = {
  badge: 'Testimoni',
  title: 'Apa Kata Mereka tentang Kami',
  cta: { label: 'Lihat Semua Ulasan', to: '/ulasan' },
}

// Baris pertama bergerak ke kanan (ltr), baris kedua ke kiri (rtl)
export const testimonialRows: TestimonialRow[] = [
  {
    id: 'row-1',
    direction: 'ltr',
    items: [
      {
        id: 'rina',
        name: 'Rina Hartati',
        role: 'Pemilik rumah',
        quote:
          'Tanamannya datang dalam kondisi sehat dan rapi. Dalam dua minggu, teras rumah saya sudah terlihat hidup lagi.',
      },
      {
        id: 'dimas',
        name: 'Dimas Prasetyo',
        role: 'Pemilik taman',
        quote:
          'Batu alamnya berkualitas dan warnanya natural. Kolam kecil di taman belakang jadi terlihat jauh lebih mewah.',
      },
      {
        id: 'sari',
        name: 'Sari Wulandari',
        role: 'Penghuni apartemen',
        quote:
          'Konsultasi penataannya sangat membantu. Mereka memberi saran tanaman yang cocok dengan cahaya di balkon saya.',
      },
      {
        id: 'bagas',
        name: 'Bagas Ramadhan',
        role: 'Procurement perusahaan',
        quote:
          'Kami memesan hampers untuk klien. Kemasannya rapi, tanamannya segar, dan pengirimannya tepat waktu.',
      },
      {
        id: 'nadia',
        name: 'Nadia Putri',
        role: 'Pelanggan bouquet',
        quote:
          'Bouquet untuk acara lamaran sesuai dengan bayangan saya. Warnanya cantik dan bunganya bertahan sampai acara selesai.',
      },
      {
        id: 'yoga',
        name: 'Yoga Kurniawan',
        role: 'Pemilik kantor',
        quote:
          'Perawatan taman bulanannya konsisten. Tim selalu datang sesuai jadwal dan memberi catatan singkat setelah kunjungan.',
      },
    ],
  },
  {
    id: 'row-2',
    direction: 'rtl',
    items: [
      {
        id: 'maya',
        name: 'Maya Anggraini',
        role: 'Office manager',
        quote:
          'Desain landscape untuk halaman kantor kami terasa segar dan nyaman. Karyawan jadi lebih betah di area terbuka.',
      },
      {
        id: 'fajar',
        name: 'Fajar Nugroho',
        role: 'Pemilik rumah',
        quote:
          'Harganya transparan dan sesuai anggaran. Hasilnya justru melebihi ekspektasi saya.',
      },
      {
        id: 'dewi',
        name: 'Dewi Lestari',
        role: 'Pelanggan pot',
        quote:
          'Potnya ternyata lebih bagus dari foto. Bahannya kokoh dan cocok untuk teras yang terkena matahari langsung.',
      },
      {
        id: 'rizky',
        name: 'Rizky Pratama',
        role: 'Pelanggan online',
        quote:
          'Pengirimannya cepat dan packing-nya aman. Tidak ada tanaman yang rusak sampai di rumah.',
      },
      {
        id: 'lia',
        name: 'Lia Permata',
        role: 'Penyelenggara acara',
        quote:
          'Rental tanaman untuk pernikahan kami sangat membantu. Tim datang pagi, menata, dan membereskan semuanya setelah acara.',
      },
      {
        id: 'hendra',
        name: 'Hendra Saputra',
        role: 'Pemilik kafe',
        quote:
          'Batu alam untuk jalur taman dipilih dengan sangat teliti. Sekarang setiap tamu selalu bertanya dari mana kami membelinya.',
      },
    ],
  },
]