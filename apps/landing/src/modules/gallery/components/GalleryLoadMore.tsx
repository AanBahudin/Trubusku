import { useEffect, useRef } from 'react'
import { Loader2 } from 'lucide-react'

type GalleryLoadMoreProps = {
  photoCount: number
  hasMore: boolean
  isLoading: boolean
  error: string | null
  onLoadMore: () => void
}

export const GalleryLoadMore = ({
  photoCount,
  hasMore,
  isLoading,
  error,
  onLoadMore,
}: GalleryLoadMoreProps) => {
  const sentinelRef = useRef<HTMLDivElement>(null)

  // Muat halaman berikutnya saat sentinel mendekati layar (400px sebelum terlihat).
  // Observer dibuat ulang setiap jumlah foto berubah. Jika sentinel masih terlihat setelah data masuk,
  // pemuatan lanjut otomatis sampai layar terisi.
  useEffect(() => {
    const element = sentinelRef.current
    if (!element || !hasMore || error) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onLoadMore()
      },
      { rootMargin: '400px 0px' }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [photoCount, hasMore, error, onLoadMore])

  return (
    <div className='flex min-h-20 flex-col items-center justify-center gap-4 text-sm text-text-muted'>
      {error ? (
        <>
          <p>{error}</p>
          <button
            type='button'
            onClick={onLoadMore}
            className='h-10 rounded-xl border border-slate-200 bg-background-card px-5 font-medium text-primary-700 transition-colors hover:bg-primary-100'
          >
            Coba lagi
          </button>
        </>
      ) : (
        <>
          {isLoading && (
            <span className='inline-flex items-center gap-2'>
              <Loader2 className='h-4 w-4 animate-spin text-primary-700' />
              Memuat foto...
            </span>
          )}

          {hasMore && <div ref={sentinelRef} aria-hidden='true' className='h-px w-full' />}

          {!hasMore && photoCount > 0 && <p>Semua foto sudah ditampilkan.</p>}
        </>
      )}
    </div>
  )
}