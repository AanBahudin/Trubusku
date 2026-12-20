import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type ServicesArrowButtonProps = {
  direction: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}

export const ServicesArrowButton = ({ direction, disabled, onClick }: ServicesArrowButtonProps) => {
  const isNext = direction === 'next'
  const Icon = isNext ? ChevronRight : ChevronLeft

  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      aria-label={isNext ? 'Layanan berikutnya' : 'Layanan sebelumnya'}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full transition-colors disabled:pointer-events-none disabled:opacity-40',
        isNext
          ? 'bg-primary-700 text-white hover:bg-primary-900'
          : 'border border-slate-200 bg-background-card text-primary-700 hover:bg-primary-100'
      )}
    >
      <Icon className='h-5 w-5' />
    </button>
  )
}