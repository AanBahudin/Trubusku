import { logos } from '@/assets/images/logos'
import type { MarqueeDirection } from '@/shared/components/MarqueeRow'

export type ClientRow = {
  id: string
  direction: MarqueeDirection
  items: string[]
}

// Logo dibagi bergantian (genap dan ganjil) agar tiap baris berisi klien yang berbeda
export const clientRows: ClientRow[] = [
  {
    id: 'row-1',
    direction: 'ltr',
    items: logos.filter((_, index) => index % 2 === 0),
  },
  {
    id: 'row-2',
    direction: 'ltr',
    items: logos.filter((_, index) => index % 2 === 1),
  },
]

export const clientsContent = {
  badge: 'Klien Kami',
  title: 'Dipercaya oleh Perusahaan dan Instansi Terkemuka',
  description:
    'Berikut sebagian mitra dan klien yang telah mempercayakan kebutuhan tanaman, batu alam, dan landscape mereka kepada kami.',
}