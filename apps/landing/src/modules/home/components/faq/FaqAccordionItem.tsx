import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { FaqItem } from '../../data/faq'

type FaqAccordionItemProps = {
  item: FaqItem
  index: number
  isOpen: boolean
  onToggle: () => void
}

export const FaqAccordionItem = ({ item, index, isOpen, onToggle }: FaqAccordionItemProps) => {
  const number = String(index + 1).padStart(2, '0')
  const buttonId = `faq-button-${item.id}`
  const panelId = `faq-panel-${item.id}`

  return (
    <li
      className={cn(
        'overflow-hidden rounded-2xl border border-slate-200 bg-background-card transition-shadow duration-300 hover:shadow-sm',
        isOpen && 'shadow-md'
      )}
    >
      <h3>
        <button
          id={buttonId}
          type='button'
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className='flex w-full items-center gap-4 px-4 py-4 text-left lg:px-5'
        >
          <span
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold transition-colors duration-300',
              isOpen ? 'bg-primary-300 text-primary-900' : 'bg-background-soft text-text-muted'
            )}
          >
            {number}
          </span>

          <span className='flex-1 text-sm font-semibold text-text-heading lg:text-base'>
            {item.question}
          </span>

          <span className='flex h-8 w-8 shrink-0 items-center justify-center'>
            {isOpen ? (
              <Minus className='h-4 w-4 stroke-text-heading' />
            ) : (
              <Plus className='h-4 w-4 stroke-text-body' />
            )}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role='region'
        aria-labelledby={buttonId}
        className={cn(
          'grid transition-[grid-template-rows,visibility] duration-300 ease-in-out',
          isOpen ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
        )}
      >
        <div className='overflow-hidden'>
          {/* Padding kiri mengikuti lebar nomor + gap agar teks jawaban sejajar dengan pertanyaan */}
          <p className='pb-5 pl-[4.5rem] pr-4 text-sm leading-relaxed text-text-body lg:pl-[4.75rem] lg:pr-5'>
            {item.answer}
          </p>
        </div>
      </div>
    </li>
  )
}