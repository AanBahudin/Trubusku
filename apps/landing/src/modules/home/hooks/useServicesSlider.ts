import { useEffect } from 'react'
import { useAutoplay } from '@/shared/hooks/useAutoplay'
import { useCarousel } from '@/shared/hooks/useCarousel'
import { useSwipe } from '@/shared/hooks/useSwipe'
import { useVisibleCount } from '@/shared/hooks/useVisibleCount'

export const SERVICE_GAP = 24

export const useServicesSlider = (total: number, autoplayDelay = 5000) => {
  const visible = useVisibleCount()
  // Posisi awal terakhir: saat semua card sudah terlihat, slider tidak bergeser lagi
  const maxStart = Math.max(total - visible, 0)

  // Setiap posisi awal dianggap satu "slide", sehingga wrap dari useCarousel bekerja
  const { index, next, prev, goTo } = useCarousel(maxStart + 1)
  const swipe = useSwipe({ onSwipeLeft: next, onSwipeRight: prev })

  useAutoplay({
    onTick: next,
    delay: autoplayDelay,
    paused: swipe.isDragging,
    resetKey: index,
  })

  // Saat layar mengecil, posisi lama bisa melewati batas yang baru
  useEffect(() => {
    if (index > maxStart) goTo(maxStart)
  }, [index, maxStart, goTo])

  return {
    visible,
    position: Math.min(index, maxStart),
    prev,
    next,
    offset: swipe.offset,
    isDragging: swipe.isDragging,
    handlers: swipe.handlers,
  }
}

export type ServicesSlider = ReturnType<typeof useServicesSlider>