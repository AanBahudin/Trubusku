import { useCallback, useEffect, useRef, useState } from 'react'

const EDGE_TOLERANCE = 4

// Mengelola status tombol prev/next untuk container yang bisa di-scroll horizontal
export const useHorizontalScroll = <T extends HTMLElement>() => {
  const ref = useRef<T>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const updateEdges = useCallback(() => {
    const el = ref.current
    if (!el) return

    const maxScroll = el.scrollWidth - el.clientWidth
    setCanScrollPrev(el.scrollLeft > EDGE_TOLERANCE)
    setCanScrollNext(el.scrollLeft < maxScroll - EDGE_TOLERANCE)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    updateEdges()
    const observer = new ResizeObserver(updateEdges)
    observer.observe(el)
    return () => observer.disconnect()
  }, [updateEdges])

  // Geser tepat satu card (lebar card + gap), atau 80% lebar container jika tidak ada card
  const scrollByCard = useCallback((direction: 1 | -1) => {
    const el = ref.current
    if (!el) return

    const card = el.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.8

    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }, [])

  return {
    ref,
    onScroll: updateEdges,
    canScrollPrev,
    canScrollNext,
    scrollPrev: () => scrollByCard(-1),
    scrollNext: () => scrollByCard(1),
  }
}