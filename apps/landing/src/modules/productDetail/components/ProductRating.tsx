import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const STAR_COUNT = 5
const STARS = Array.from({ length: STAR_COUNT })

const StarRow = ({ className }: { className: string }) => (
  <div className={cn('flex gap-0.5', className)}>
    {STARS.map((_, index) => (
      <Star key={index} className='h-4 w-4 fill-current' />
    ))}
  </div>
)

type ProductRatingProps = {
  rating: number
  reviews: string
}

export const ProductRating = ({ rating, reviews }: ProductRatingProps) => {
  // Lebar bintang aktif mengikuti nilai rating, sehingga 4.7 menjadi 94% terisi
  const fillPercent = Math.min(Math.max(rating / STAR_COUNT, 0), 1) * 100

  return (
    <div className='flex flex-wrap items-center gap-2'>
      <div className='relative'>
        <StarRow className='text-secondary-300' />
        <div
          className='absolute inset-y-0 left-0 overflow-hidden'
          style={{ width: `${fillPercent}%` }}
        >
          <StarRow className='text-primary-700' />
        </div>
      </div>

      <span className='text-sm font-medium text-text-heading'>{rating}</span>
      <span className='text-text-muted'>•</span>
      <span className='text-sm font-medium text-text-body underline underline-offset-2'>
        {reviews} Reviews
      </span>
    </div>
  )
}