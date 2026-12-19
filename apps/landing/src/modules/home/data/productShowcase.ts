import flowerImage from '@/assets/images/flower2.jpeg'

export type ShowcaseProduct = {
  id: string
  title: string
  category: string
  price: number
  image: string
}

export type ShowcaseCategoryData = {
  id: string
  title: string
  href: string
  products: ShowcaseProduct[]
}

// Placeholder agar layout bisa dicek. Ganti dengan data dari API saat sudah tersedia.
const createPlaceholderProducts = (
  prefix: string,
  category: string,
  count = 8
): ShowcaseProduct[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `${prefix}-${index + 1}`,
    title: 'Lorem Ipsum',
    category,
    price: 100000,
    image: flowerImage,
  }))

export const productShowcaseContent = {
  badge: 'Katalog Kami',
  title: 'Temukan Pilihan Terbaik untuk Ruang Anda',
  description:
    'Tanaman, batu alam, hampers, bouquet, dan pot pilihan yang kami kurasi setiap minggunya.',
}

// href memakai nilai filter yang sudah ada di halaman produk
export const productShowcaseCategories: ShowcaseCategoryData[] = [
  {
    id: 'tumbuhan-on-the-spot',
    title: 'Tumbuhan On The Spot',
    href: '/produk?tipe=tanaman',
    products: createPlaceholderProducts('tumbuhan', 'Tanaman'),
  },
  {
    id: 'batu-alam-minggu-ini',
    title: 'Batu Alam Pilihan Minggu Ini',
    href: '/produk?tipe=material-dekorasi',
    products: createPlaceholderProducts('batu', 'Batu Alam'),
  },
  {
    id: 'hampers-bestseller',
    title: 'Hampers Bestseller',
    href: '/produk',
    products: createPlaceholderProducts('hampers', 'Hampers'),
  },
  {
    id: 'bouquet-on-the-spot',
    title: 'Bouquet On The Spot',
    href: '/produk',
    products: createPlaceholderProducts('bouquet', 'Bouquet'),
  },
  {
    id: 'good-looking-pot',
    title: 'Good Looking Pot',
    href: '/produk?tipe=pot-dan-wadah',
    products: createPlaceholderProducts('pot', 'Pot'),
  },
]