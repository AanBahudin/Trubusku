import { Clock, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import { siteContact } from '@/shared/config/site'

export type ContactInfoItem = {
  id: string
  icon: LucideIcon
  title: string
  value: string
  href?: string
}

export const contactPageContent = {
  badge: 'Kontak',
  title: 'Mari Berbincang tentang Kebutuhan Taman Anda',
  description:
    'Punya pertanyaan, masukan, atau ingin berkonsultasi soal tanaman dan batu alam? Tulis pesan Anda, lalu kirim langsung ke WhatsApp kami.',
  form: {
    title: 'Tulis Pesan Anda',
    nameLabel: 'Nama',
    namePlaceholder: 'Masukkan nama Anda',
    messageLabel: 'Pesan',
    messagePlaceholder: 'Tulis pertanyaan atau kebutuhan Anda di sini...',
    submitLabel: 'Kirim via WhatsApp',
    hint: 'Pesan akan terbuka di WhatsApp. Tekan kirim di aplikasi untuk menyelesaikannya.',
  },
  limits: {
    name: 60,
    message: 500,
  },
  infoItems: [
    {
      id: 'email',
      icon: Mail,
      title: 'Email kami',
      value: siteContact.email,
      href: `mailto:${siteContact.email}`,
    },
    {
      id: 'telepon',
      icon: Phone,
      title: 'Pesan singkat (jam kerja)',
      value: siteContact.phone,
    },
    {
      id: 'lokasi',
      icon: MapPin,
      title: 'Lokasi toko',
      value: siteContact.address,
    },
    {
      id: 'balasan',
      icon: Clock,
      title: 'Waktu balasan',
      value: 'Kami membalas setiap pesan pada jam kerja',
    },
  ] satisfies ContactInfoItem[],
}