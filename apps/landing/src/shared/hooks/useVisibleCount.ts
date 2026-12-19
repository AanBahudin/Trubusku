import { useEffect, useState } from 'react'

const MD_QUERY = '(min-width: 768px)'
const XL_QUERY = '(min-width: 1280px)'

// Jumlah card yang terlihat mengikuti breakpoint Tailwind: 1 (mobile), 2 (md), 3 (xl)
const readVisibleCount = () => {
  if (window.matchMedia(XL_QUERY).matches) return 3
  if (window.matchMedia(MD_QUERY).matches) return 2
  return 1
}

export const useVisibleCount = () => {
  const [count, setCount] = useState(readVisibleCount)

  useEffect(() => {
    const queries = [window.matchMedia(MD_QUERY), window.matchMedia(XL_QUERY)]
    const update = () => setCount(readVisibleCount())

    queries.forEach((query) => query.addEventListener('change', update))
    return () => queries.forEach((query) => query.removeEventListener('change', update))
  }, [])

  return count
}