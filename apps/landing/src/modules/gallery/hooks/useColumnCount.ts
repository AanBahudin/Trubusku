import { useEffect, useState } from 'react'

const BREAKPOINTS = [
  { query: '(min-width: 1280px)', columns: 4 },
  { query: '(min-width: 1024px)', columns: 3 },
  { query: '(min-width: 640px)', columns: 2 },
] as const

const DEFAULT_COLUMNS = 2

const readColumnCount = () =>
  BREAKPOINTS.find(({ query }) => window.matchMedia(query).matches)?.columns ?? DEFAULT_COLUMNS

export const useColumnCount = () => {
  const [count, setCount] = useState(readColumnCount)

  useEffect(() => {
    const queries = BREAKPOINTS.map(({ query }) => window.matchMedia(query))
    const update = () => setCount(readColumnCount())

    queries.forEach((media) => media.addEventListener('change', update))
    return () => queries.forEach((media) => media.removeEventListener('change', update))
  }, [])

  return count
}