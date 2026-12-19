import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

type ShowcaseCategoryHeaderProps = {
  title: string
  href: string
  canScrollPrev: boolean
  canScrollNext: boolean
  onPrev: () => void
  onNext: () => void
}

export const ShowcaseCategoryHeader = ({
  title,
  href,
  canScrollPrev,
  canScrollNext,
  onPrev,
  onNext,
}: ShowcaseCategoryHeaderProps) => (
  <header className='flex items-center justify-between gap-4'>
    <h3 className='text-lg font-semibold text-text-heading lg:text-2xl'>{title}</h3>

    <div className='flex items-center gap-4'>
      <Link
        to={href}
        className='flex items-center gap-1 text-sm font-medium text-primary-700 transition-colors hover:text-primary-900'
      >
        <span>Selengkapnya</span>
        <ArrowRight className='h-4 w-4' />
      </Link>

      <div className='hidden items-center gap-2 lg:flex'>
        <ScrollButton direction='prev' disabled={!canScrollPrev} onClick={onPrev} />
        <ScrollButton direction='next' disabled={!canScrollNext} onClick={onNext} />
      </div>
    </div>
  </header>
)

type ScrollButtonProps = {
  direction: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}

const ScrollButton = ({ direction, disabled, onClick }: ScrollButtonProps) => {
  const isNext = direction === 'next'
  const Icon = isNext ? ChevronRight : ChevronLeft

  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      aria-label={isNext ? 'Geser ke kanan' : 'Geser ke kiri'}
      className='flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-background-card text-text-body transition-colors hover:bg-primary-100 disabled:pointer-events-none disabled:opacity-40'
    >
      <Icon className='h-4 w-4' />
    </button>
  )
}