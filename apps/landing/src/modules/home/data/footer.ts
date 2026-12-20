export type FooterLink = {
  id: string
  label: string
  to: string
}

export type FooterSocialId = 'instagram' | 'x' | 'facebook' | 'tiktok'

export type FooterSocial = {
  id: FooterSocialId
  label: string
  url: string
}

export type FooterWhatsApp = {
  id: string
  label: string
  number: string
  href: string
}

export type FooterContent = {
  brand: {
    name: string
    tagline: string
    subtitle: string
    description: string
  }
  newsletter: {
    title: string
    description: string
    placeholder: string
    cta: string
  }
  links: {
    title: string
    items: FooterLink[]
  }
  contact: {
    title: string
    phone: {
      value: string
      label: string
      href: string
      note: string
    }
    whatsapp: FooterWhatsApp[]
  }
  social: {
    title: string
    items: FooterSocial[]
  }
  bottom: {
    left: string
    right: string
  }
}

export const footerContent: FooterContent = {
  brand: {
    name: 'TRUBUSKU',
    tagline: 'Plants Shop',
    subtitle: 'Garden Specialist',
    description:
      'Platform resmi Kios Batu Alam Trubusku. Jembatan masyarakat dan perusahaan terbaik Indonesia.',
  },
  newsletter: {
    title: 'Dapatkan Info Terbaru',
    description: 'Promo, koleksi baru, dan tips merawat tanaman langsung ke email Anda.',
    placeholder: 'Masukkan email Anda',
    cta: 'Berlangganan',
  },
  links: {
    title: 'Links',
    items: [
      { id: 'tentang', label: 'Tentang Trubusku', to: '/tentang' },
      { id: 'produk', label: 'Produk Trubusku', to: '/produk' },
      { id: 'layanan', label: 'Layanan Trubusku', to: '/layanan' },
      { id: 'faq', label: 'FAQ', to: '/faq' },
      { id: 'galeri', label: 'Galeri Trubusku', to: '/galeri' },
    ],
  },
  contact: {
    title: 'Kontak',
    phone: {
      value: '234123',
      label: '(Jam Kerja)',
      href: 'tel:234123',
      note: 'Konsultasi & Aduan (text only)',
    },
    whatsapp: [
      { id: 'wa-1', label: 'Perusahaan', number: '0813-2064-789', href: 'https://wa.me/628132064789' },
      { id: 'wa-2', label: 'Perusahaan', number: '0819-2364-219', href: 'https://wa.me/628192364219' },
    ],
  },
  social: {
    title: 'Media Sosial',
    // Ganti url dengan akun Trubusku yang sebenarnya
    items: [
      { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
      { id: 'x', label: 'X', url: 'https://x.com/' },
      { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
      { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/' },
    ],
  },
  bottom: {
    left: 'Kios Batu Alam Trubusku',
    right: 'Dilindungi Hak Cipta dan Ketentuan Berlaku',
  },
}