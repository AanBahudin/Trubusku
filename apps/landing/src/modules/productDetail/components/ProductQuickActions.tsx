import { Heart, MessageCircle, Share2 } from 'lucide-react'

const quickActions = [
  { label: 'Tambah ke favorit', Icon: Heart },
  { label: 'Bagikan produk', Icon: Share2 },
  { label: 'Tanya penjual', Icon: MessageCircle },
]

export const ProductQuickActions = () => (
  <div className='flex justify-end gap-3'>
    {quickActions.map(({ label, Icon }) => (
      <button
        key={label}
        type='button'
        aria-label={label}
        className='flex h-9 w-9 items-center justify-center rounded-full text-text-body transition-colors hover:bg-primary-100'
      >
        <Icon className='h-5 w-5' />
      </button>
    ))}
  </div>
)