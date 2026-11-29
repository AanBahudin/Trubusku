import { useEffect, useState } from 'react'

export type Photo = {
  src: string
  alt: string
  caption?: string
}

export default function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null)

  const move = (step: number) =>
    setActive((i) => (i === null ? i : (i + step + photos.length) % photos.length))

  // Keyboard dan kunci scroll saat lightbox terbuka
  useEffect(() => {
    if (active === null) return
    const total = photos.length
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((i) => (i === null ? i : (i + 1) % total))
      if (e.key === 'ArrowLeft') setActive((i) => (i === null ? i : (i - 1 + total) % total))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active, photos.length])

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      {/* columns = susunan masonry seperti Pinterest */}
      <div className="columns-1 gap-4 md:columns-3 lg:columns-4">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(i)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-stone-100"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="block w-full transition duration-500 group-hover:scale-105"
            />
            {photo.caption && (
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100">
                <p className="text-left text-sm font-medium text-white">{photo.caption}</p>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <img
            src={photos[active].src}
            alt={photos[active].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />

          {photos[active].caption && (
            <p className="absolute bottom-6 text-sm text-white/80">{photos[active].caption}</p>
          )}

          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1 text-white hover:bg-white/20"
          >
            ✕
          </button>

          <button
            type="button"
            aria-label="Sebelumnya"
            onClick={(e) => {
              e.stopPropagation()
              move(-1)
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-2 text-2xl text-white hover:bg-white/20"
          >
            ‹
          </button>

          <button
            type="button"
            aria-label="Berikutnya"
            onClick={(e) => {
              e.stopPropagation()
              move(1)
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-2 text-2xl text-white hover:bg-white/20"
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}