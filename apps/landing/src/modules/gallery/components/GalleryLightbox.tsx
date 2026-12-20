import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Loader2, X } from 'lucide-react'
import { useSwipe } from '@/shared/hooks/useSwipe'
import type { GalleryPhoto } from '../types'

type GalleryLightboxProps = {
  photos: GalleryPhoto[]
  index: number
  counterTotal: string
  canPrev: boolean
  canNext: boolean
  isLoadingMore: boolean
  onPrev: () => void
  onNext: () => void
  onClose: () => void
}

const navButtonClass =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:pointer-events-none disabled:opacity-30'

export const GalleryLightbox = ({
  photos,
  index,
  counterTotal,
  canPrev,
  canNext,
  isLoadingMore,
  onPrev,
  onNext,
  onClose,
}: GalleryLightboxProps) => {
  const dialogRef = useRef<HTMLDivElement>(null)
  const photo = photos[index]
  const swipe = useSwipe({ onSwipeLeft: onNext, onSwipeRight: onPrev })

  // Fokus ke dialog dan kunci scroll halaman di belakang
  useEffect(() => {
    dialogRef.current?.focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Keyboard: Esc untuk menutup, panah kiri dan kanan untuk berpindah
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft' && canPrev) onPrev()
      if (event.key === 'ArrowRight' && canNext) onNext()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose, onPrev, onNext, canPrev, canNext])

  // Muat lebih dulu foto sebelum dan sesudah, agar perpindahan terasa cepat
  useEffect(() => {
    ;[photos[index - 1], photos[index + 1]].forEach((neighbor) => {
      if (!neighbor) return
      const preload = new Image()
      preload.src = neighbor.src
    })
  }, [photos, index])

  return createPortal(
    <div
      ref={dialogRef}
      role='dialog'
      aria-modal='true'
      aria-label={`Galeri: ${photo.title}`}
      tabIndex={-1}
      className='fixed inset-0 z-50 bg-black/90 outline-none backdrop-blur-sm'
      onClick={(event) => {
        // Klik area gelap di sekitar foto akan menutup galeri
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className='flex h-full w-full flex-col p-4 lg:p-8'>
        <div className='flex items-center justify-between'>
          <span className='text-sm text-white/70'>
            {index + 1} / {counterTotal}
          </span>

          <button type='button' onClick={onClose} aria-label='Tutup galeri' className={navButtonClass}>
            <X className='h-5 w-5' />
          </button>
        </div>

        <div className='flex min-h-0 flex-1 items-center justify-center gap-3 py-4 lg:gap-6'>
          <button
            type='button'
            onClick={onPrev}
            disabled={!canPrev}
            aria-label='Foto sebelumnya'
            className={navButtonClass}
          >
            <ChevronLeft className='h-5 w-5' />
          </button>

          <div
            {...swipe.handlers}
            className='flex min-w-0 flex-1 touch-none select-none items-center justify-center'
          >
            <img
              key={photo.id}
              src={photo.src}
              alt={photo.alt}
              draggable={false}
              className='max-h-[70vh] max-w-full rounded-xl object-contain'
            />
          </div>

          <button
            type='button'
            onClick={onNext}
            disabled={!canNext}
            aria-label='Foto berikutnya'
            className={navButtonClass}
          >
            <ChevronRight className='h-5 w-5' />
          </button>
        </div>

        <div className='flex flex-col items-center gap-1 text-center text-white'>
          <p className='text-sm font-semibold'>{photo.title}</p>
          <p className='text-xs text-white/60'>{photo.category}</p>

          {isLoadingMore && (
            <p className='mt-1 inline-flex items-center gap-2 text-xs text-white/70'>
              <Loader2 className='h-3.5 w-3.5 animate-spin' />
              Memuat foto berikutnya...
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}