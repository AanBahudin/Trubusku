import { cn } from '@/lib/utils'
import type { SolutionItem } from '../../data/solutions'

type SolutionTabItemProps = {
  item: SolutionItem
  index: number
  isActive: boolean
  onSelect: () => void
}

export const SolutionTabItem = ({ item, index, isActive, onSelect }: SolutionTabItemProps) => {
  const number = String(index + 1).padStart(2, '0')

  return (
    <li>
      <button
        type='button'
        onClick={onSelect}
        aria-pressed={isActive}
        className={cn(
          'flex w-full items-start gap-4 rounded-2xl px-5 py-4 text-left transition-colors duration-300',
          isActive ? 'bg-primary-900 text-white' : 'text-text-heading hover:bg-background-card'
        )}
      >
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background-card text-sm font-medium',
            isActive ? 'text-primary-900' : 'border border-slate-200 text-text-body'
          )}
        >
          {number}
        </span>

        {/* span, bukan div/h3, karena berada di dalam button */}
        <span className='flex flex-col gap-1'>
          <span className='block text-base font-semibold lg:text-lg'>{item.title}</span>
          <span
            className={cn(
              'block text-sm leading-relaxed',
              isActive ? 'text-white/75' : 'text-text-muted'
            )}
          >
            {item.description}
          </span>
        </span>
      </button>
    </li>
  )
}