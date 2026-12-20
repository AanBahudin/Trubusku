import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchGalleryPage } from '../api/galleryApi'
import type { GalleryPhoto } from '../types'

const DEFAULT_PAGE_SIZE = 12
const ERROR_MESSAGE = 'Foto belum bisa dimuat. Periksa koneksi lalu coba lagi.'

export const useInfiniteGallery = (pageSize = DEFAULT_PAGE_SIZE) => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([])
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Ref dipakai agar loadMore tidak berubah setiap state berubah, dan agar request ganda tercegah
  const pageRef = useRef(0)
  const hasMoreRef = useRef(true)
  const loadingRef = useRef(false)

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return

    loadingRef.current = true
    setIsLoading(true)
    setError(null)

    try {
      const nextPage = pageRef.current + 1
      const result = await fetchGalleryPage(nextPage, pageSize)

      pageRef.current = nextPage
      hasMoreRef.current = result.hasMore
      setPhotos((previous) => [...previous, ...result.items])
      setHasMore(result.hasMore)
    } catch {
      setError(ERROR_MESSAGE)
    } finally {
      loadingRef.current = false
      setIsLoading(false)
    }
  }, [pageSize])

  // Muat halaman pertama saat halaman dibuka. Di mode development React menjalankan efek dua kali,
  // dan loadingRef mencegah halaman pertama terambil dua kali.
  useEffect(() => {
    void loadMore()
  }, [loadMore])

  return { photos, hasMore, isLoading, error, loadMore }
}