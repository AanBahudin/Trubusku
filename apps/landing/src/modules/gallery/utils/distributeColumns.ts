import type { GalleryPhoto } from '../types'

// Menempatkan tiap foto ke kolom yang paling pendek. Karena urutannya tetap,
// foto yang ditambahkan di akhir tidak mengubah posisi foto yang sudah tampil.
export const distributeColumns = (photos: GalleryPhoto[], columnCount: number): GalleryPhoto[][] => {
  const columns = Array.from({ length: columnCount }, () => ({
    photos: [] as GalleryPhoto[],
    height: 0,
  }))

  photos.forEach((photo) => {
    const shortest = columns.reduce(
      (min, column) => (column.height < min.height ? column : min),
      columns[0]
    )
    shortest.photos.push(photo)
    // Lebar setiap kolom dianggap 1, sehingga tinggi foto = 1 / rasio
    shortest.height += 1 / photo.ratio
  })

  return columns.map((column) => column.photos)
}