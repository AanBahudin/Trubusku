import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type ServicesHeaderProps = {
  badge: string
  titleLead: string
  titleMuted: string
  onPrev: () => void
  onNext: () => void
}

export const ServicesHeader = ({
  badge,
  titleLead,
  titleMuted,
  onPrev,
  onNext,
}: ServicesHeaderProps) => (
  <header className='flex items-start justify-between gap-6'>
    <div className='flex flex-col items-start gap-4'>
      <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
        <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
        {badge}
      </span>

      <h2 className='text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
        {titleLead}
        <span className='block text-text-muted'>{titleMuted}</span>
      </h2>
    </div>

    <div className='flex shrink-0 items-center gap-3'>
      <ArrowButton direction='prev' onClick={onPrev} />
      <ArrowButton direction='next' onClick={onNext} />
    </div>
  </header>
)

type ArrowButtonProps = {
  direction: 'prev' | 'next'
  onClick: () => void
}

const ArrowButton = ({ direction, onClick }: ArrowButtonProps) => {
  const isNext = direction === 'next'
  const Icon = isNext ? ChevronRight : ChevronLeft

  return (
    <button
      type='button'
      onClick={onClick}
      aria-label={isNext ? 'Layanan berikutnya' : 'Layanan sebelumnya'}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200',
        isNext
          ? 'bg-primary-700 text-white hover:bg-primary-900'
          : 'bg-primary-100 text-primary-700 hover:bg-primary-300'
      )}
    >
      <Icon className='h-5 w-5' />
    </button>
  )
}