export const ALL_VALUE = 'semua'

export type FilterOption = { value: string; label: string }
export type FilterGroup = { key: string; title: string; options: FilterOption[] }

// Key: nama query param di URL. Value: nilai slug yang tampil di URL.
export type ActiveFilters = Record<string, string[]>

const SEMUA: FilterOption = { value: ALL_VALUE, label: 'Semua' }

export const productFilterGroups: FilterGroup[] = [
  {
    key: 'tipe',
    title: 'Tipe Produk',
    options: [
      SEMUA,
      { value: 'tanaman', label: 'Tanaman' },
      { value: 'pot-dan-wadah', label: 'Pot dan Wadah' },
      { value: 'material-dekorasi', label: 'Material & Dekorasi' },
      { value: 'perlengkapan-taman', label: 'Perlengkapan Taman' },
    ],
  },
  {
    key: 'tanaman',
    title: 'Tanaman',
    options: [
      SEMUA,
      { value: 'tanaman-buah', label: 'Tanaman Buah' },
      { value: 'tanaman-pelindung', label: 'Tanaman Pelindung' },
      { value: 'tanaman-indoor', label: 'Tanaman Indoor' },
      { value: 'tanaman-gantung', label: 'Tanaman Gantung' },
      { value: 'tanaman-hias', label: 'Tanaman Hias' },
      { value: 'anggrek', label: 'Anggrek' },
    ],
  },
  {
    key: 'pot',
    title: 'Pot & Wadah',
    options: [
      SEMUA,
      { value: 'pot-plastik', label: 'Pot Plastik' },
      { value: 'pot-terakota', label: 'Pot Terakota' },
      { value: 'pot-keramik', label: 'Pot Keramik' },
    ],
  },
  {
    key: 'perlengkapan',
    title: 'Perlengkapan Taman',
    options: [
      SEMUA,
      { value: 'media-tanam', label: 'Media Tanam' },
      { value: 'aksesoris-taman', label: 'Aksesoris Taman' },
    ],
  },
]

// Mengubah pilihan satu grup. "Semua" selalu mengosongkan pilihan grup tersebut.
export const toggleValue = (selected: string[], value: string): string[] => {
  if (value === ALL_VALUE) return []
  return selected.includes(value)
    ? selected.filter((v) => v !== value)
    : [...selected, value]
}

// Membaca filter dari URL dan membuang nilai yang tidak dikenal
export const readFiltersFromParams = (params: URLSearchParams): ActiveFilters =>
  Object.fromEntries(
    productFilterGroups.map((group) => {
      const allowed = new Set(group.options.map((option) => option.value))
      const values = [...new Set(params.getAll(group.key))].filter(
        (value) => value !== ALL_VALUE && allowed.has(value)
      )
      return [group.key, values]
    })
  )

export const countActiveFilters = (filters: ActiveFilters) =>
  Object.values(filters).reduce((total, values) => total + values.length, 0)