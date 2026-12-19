import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Funnel, X } from 'lucide-react'
import { Button } from '@/shared/components'
import { productFilterGroups, toggleValue, type ActiveFilters } from '../data/productFilters'
import { useProductFilters } from '../hooks/useProductFilters'
import FilterCheckboxGroup from './FilterCheckboxGroup'

type ProductFilterModalProps = {
  className?: string
}

const ProductFilterModal = ({ className }: ProductFilterModalProps) => {
  const { filters, activeCount, applyFilters } = useProductFilters()

  const [isOpen, setIsOpen] = useState(false)
  // Draft: perubahan belum masuk URL sebelum tombol "Terapkan" ditekan
  const [draft, setDraft] = useState<ActiveFilters>({})
  const dialogRef = useRef<HTMLDivElement>(null)

  const openModal = () => {
    setDraft(filters) // sinkronkan draft dengan URL setiap kali modal dibuka
    setIsOpen(true)
  }

  const closeModal = () => setIsOpen(false)

  const handleToggle = (groupKey: string, value: string) => {
    setDraft((prev) => ({
      ...prev,
      [groupKey]: toggleValue(prev[groupKey] ?? [], value),
    }))
  }

  const handleApply = () => {
    applyFilters(draft)
    closeModal()
  }

  const handleReset = () => setDraft({})

  // Fokus ke dialog, tutup dengan Esc, dan kunci scroll halaman saat modal terbuka
  useEffect(() => {
    if (!isOpen) return

    dialogRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <>
      <button
        type='button'
        onClick={openModal}
        aria-label='Buka filter'
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl hover:bg-secondary-100 ${className ?? ''}`}
      >
        <Funnel className='h-5 w-5 stroke-secondary-700' />
        {activeCount > 0 && (
          <span className='absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-700 px-1 text-xs font-semibold text-white'>
            {activeCount}
          </span>
        )}
      </button>

      {isOpen &&
        createPortal(
          <div className='fixed inset-0 z-50 flex items-end justify-center'>
            <div
              className='absolute inset-0 bg-black/40'
              onClick={closeModal}
              aria-hidden='true'
            />

            <div
              ref={dialogRef}
              role='dialog'
              aria-modal='true'
              aria-labelledby='product-filter-title'
              tabIndex={-1}
              className='relative flex max-h-[85vh] w-full flex-col rounded-t-2xl bg-background-card shadow-xl outline-none'
            >
              <header className='flex items-center justify-between border-b border-slate-200 px-5 py-4'>
                <h2 id='product-filter-title' className='text-lg font-semibold text-secondary-900'>
                  Filter
                </h2>
                <button
                  type='button'
                  onClick={closeModal}
                  aria-label='Tutup filter'
                  className='rounded-lg p-1 hover:bg-secondary-100'
                >
                  <X className='h-5 w-5 stroke-secondary-700' />
                </button>
              </header>

              <div className='flex flex-1 flex-col gap-6 overflow-y-auto px-5 py-4'>
                {productFilterGroups.map((group) => (
                  <FilterCheckboxGroup
                    key={group.key}
                    group={group}
                    selected={draft[group.key] ?? []}
                    onToggle={(value) => handleToggle(group.key, value)}
                  />
                ))}
              </div>

              <footer className='flex gap-3 border-t border-slate-200 px-5 py-4'>
                <button
                  type='button'
                  onClick={handleReset}
                  className='h-10 flex-1 rounded-xl border border-slate-200 text-sm text-secondary-700 hover:bg-secondary-100'
                >
                  Reset
                </button>
                <Button onClick={handleApply} className='flex-1'>
                  Terapkan
                </Button>
              </footer>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export default ProductFilterModal