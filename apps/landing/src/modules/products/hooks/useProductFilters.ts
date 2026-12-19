import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import {
  countActiveFilters,
  productFilterGroups,
  readFiltersFromParams,
  toggleValue,
  type ActiveFilters,
} from '../data/productFilters'

const PAGE_PARAM = 'page'

const writeGroup = (params: URLSearchParams, key: string, values: string[]) => {
  params.delete(key)
  values.forEach((value) => params.append(key, value))
}

export const useProductFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo(() => readFiltersFromParams(searchParams), [searchParams])

  // Mengganti seluruh filter sekaligus (dipakai modal saat "Terapkan")
  const applyFilters = useCallback(
    (next: ActiveFilters) => {
      setSearchParams((prev) => {
        const params = new URLSearchParams(prev)
        productFilterGroups.forEach((group) => writeGroup(params, group.key, next[group.key] ?? []))
        params.delete(PAGE_PARAM)
        return params
      })
    },
    [setSearchParams]
  )

  // Mengubah satu pilihan (dipakai sidebar desktop). Membaca dari prev agar aman saat klik beruntun
  const toggleFilter = useCallback(
    (groupKey: string, value: string) => {
      setSearchParams((prev) => {
        const params = new URLSearchParams(prev)
        const current = readFiltersFromParams(prev)[groupKey] ?? []
        writeGroup(params, groupKey, toggleValue(current, value))
        params.delete(PAGE_PARAM)
        return params
      })
    },
    [setSearchParams]
  )

  return {
    filters,
    activeCount: countActiveFilters(filters),
    applyFilters,
    toggleFilter,
  }
}