import { useState } from 'react'
import { cn } from '@/lib/utils'

type ProductDescriptionProps = {
  text: string
}

export const ProductDescription = ({ text }: ProductDescriptionProps) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className='flex flex-col gap-1.5'>
      <h3 className='text-sm font-semibold text-text-heading'>Description</h3>

      <p
        className={cn(
          'text-xs leading-relaxed text-text-body lg:text-sm',
          !isExpanded && 'line-clamp-3'
        )}
      >
        {text}
      </p>

      <button
        type='button'
        onClick={() => setIsExpanded((prev) => !prev)}
        className='w-fit text-xs font-medium text-primary-700 hover:underline lg:text-sm'
      >
        {isExpanded ? 'See Less' : 'See More...'}
      </button>
    </div>
  )
}