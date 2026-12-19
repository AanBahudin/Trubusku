export type ContactSocialId = 'instagram' | 'x' | 'facebook' | 'tiktok'

export type ContactSocial = {
  id: ContactSocialId
  label: string
  url: string
}

export type ContactLocation = {
  lat: number
  lng: number
  title: string
  url: string
}

export type ContactContent = {
  brandName: string
  eyebrow: string
  title: string
  description: string
  email: string
  address: string
  primaryCtaLabel: string
  socialsTitle: string
  socials: ContactSocial[]
  location: ContactLocation
}

export const contactContent: ContactContent = {
  brandName: 'Trubusku',
  eyebrow: 'Hubungi Kami',
  title: 'Kami Selalu Siap Membantu dan Menjawab Pertanyaan Anda',
  description:
    'Punya pertanyaan seputar tanaman, batu alam, atau layanan landscaping? Tim kami siap membantu melalui kontak berikut.',
  email: 'Trubusku@gmail.com',
  address: 'Jl. Lingkar Selatan, Harjatani, Kramatwatu Cilegon, Banten',
  primaryCtaLabel: 'Kirim Email',
  socialsTitle: 'Atau ikuti kami di',
  // Ganti url dengan akun media sosial yang sebenarnya
  socials: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { id: 'x', label: 'X', url: 'https://x.com/' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/' },
  ],
  location: {
    // Koordinat dari link Google Maps: !3d (lat) dan !4d (lng)
    lat: -6.0446995,
    lng: 106.0742236,
    title: 'Peta lokasi Trubusku II',
    url: 'https://www.google.com/maps/place/Trubusku+II/@-6.0446995,106.0716487,1160m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e418dcc0a20f1df:0x9cbb563b8cac37d7!8m2!3d-6.0446995!4d106.0742236!16s%2Fg%2F11y5gzpx4t?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  },
}