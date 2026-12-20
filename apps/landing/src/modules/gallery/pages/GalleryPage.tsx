import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Wrapper } from '@/shared/components'
import { galleryContent } from '../data/galleryContent'
import { useInfiniteGallery } from '../hooks/useInfiniteGallery'
import { useColumnCount } from '../hooks/useColumnCount'
import { distributeColumns } from '../utils/distributeColumns'
import { GalleryHeader } from '../components/GalleryHeader'
import { GalleryMasonry } from '../components/GalleryMasonry'
import { GalleryLoadMore } from '../components/GalleryLoadMore'
import { GalleryLightbox } from '../components/GalleryLightbox'

const GalleryPage = () => {
  const { photos, hasMore, isLoading, error, loadMore } = useInfiniteGallery()
  const columnCount = useColumnCount()
  const columns = useMemo(() => distributeColumns(photos, columnCount), [photos, columnCount])

  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  // Menandai permintaan "foto berikutnya" saat foto terakhir sudah terbuka dan data baru sedang dimuat
  const pendingNextRef = useRef(false)

  const lastIndex = photos.length - 1
  const canPrev = activeIndex !== null && activeIndex > 0
  const canNext = activeIndex !== null && (activeIndex < lastIndex || hasMore)
  const counterTotal = hasMore ? `${photos.length}+` : String(photos.length)

  const openAt = useCallback(
    (id: string) => {
      const index = photos.findIndex((photo) => photo.id === id)
      if (index >= 0) setActiveIndex(index)
    },
    [photos]
  )

  const closeLightbox = useCallback(() => {
    pendingNextRef.current = false
    setActiveIndex(null)
  }, [])

  const goPrev = useCallback(() => {
    setActiveIndex((index) => (index !== null && index > 0 ? index - 1 : index))
  }, [])

  const goNext = useCallback(() => {
    if (activeIndex === null) return

    if (activeIndex < photos.length - 1) {
      setActiveIndex(activeIndex + 1)
    } else if (hasMore) {
      // Foto terakhir yang sudah dimuat: ambil halaman berikutnya, lalu lanjut otomatis
      pendingNextRef.current = true
      void loadMore()
    }
  }, [activeIndex, photos.length, hasMore, loadMore])

  // Setelah data baru masuk, lanjutkan ke foto berikutnya. Jika pemuatan gagal, batalkan permintaan.
  useEffect(() => {
    if (!pendingNextRef.current || activeIndex === null) return

    if (activeIndex < photos.length - 1) {
      pendingNextRef.current = false
      setActiveIndex(activeIndex + 1)
    } else if (!isLoading) {
      pendingNextRef.current = false
    }
  }, [activeIndex, photos.length, isLoading])

  return (
    <main className='w-full min-h-screen bg-background pt-28 pb-24 lg:pt-36'>
      <Wrapper className='flex flex-col gap-14'>
        <GalleryHeader
          badge={galleryContent.badge}
          title={galleryContent.title}
          description={galleryContent.description}
        />

        <GalleryMasonry columns={columns} onOpen={openAt} />

        <GalleryLoadMore
          photoCount={photos.length}
          hasMore={hasMore}
          isLoading={isLoading}
          error={error}
          onLoadMore={loadMore}
        />
      </Wrapper>

      {activeIndex !== null && photos[activeIndex] && (
        <GalleryLightbox
          photos={photos}
          index={activeIndex}
          counterTotal={counterTotal}
          canPrev={canPrev}
          canNext={canNext}
          isLoadingMore={isLoading}
          onPrev={goPrev}
          onNext={goNext}
          onClose={closeLightbox}
        />
      )}
    </main>
  )
}

export default GalleryPage