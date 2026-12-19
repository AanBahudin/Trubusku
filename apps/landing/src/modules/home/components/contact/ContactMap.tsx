import { ExternalLink } from 'lucide-react'

type ContactMapProps = {
  lat: number
  lng: number
  title: string
  url: string
}

export const ContactMap = ({ lat, lng, title, url }: ContactMapProps) => {
  // Parameter q berisi koordinat, sehingga pin langsung berada di titik lokasi
  const src = `https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`

  return (
    <div className='relative h-80 overflow-hidden rounded-2xl border border-slate-200 bg-secondary-50 lg:h-auto lg:min-h-[32rem]'>
      <iframe
        title={title}
        src={src}
        loading='lazy'
        referrerPolicy='no-referrer-when-downgrade'
        allowFullScreen
        className='absolute inset-0 h-full w-full border-0'
      />

      <a
        href={url}
        target='_blank'
        rel='noopener noreferrer'
        className='absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-background-card px-4 py-2 text-xs font-semibold text-primary-700 shadow-md transition-colors hover:bg-primary-100'
      >
        <span>Buka di Google Maps</span>
        <ExternalLink className='h-3.5 w-3.5' />
      </a>
    </div>
  )
}