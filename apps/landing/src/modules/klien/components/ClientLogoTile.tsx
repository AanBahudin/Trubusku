type ClientLogoTileProps = {
  src: string
}

export const ClientLogoTile = ({ src }: ClientLogoTileProps) => (
  <li className='flex h-28 items-center justify-center rounded-2xl border border-slate-200 bg-background-card px-6 transition-shadow duration-300 hover:shadow-md'>
    {/* Kotak tetap dan object-contain membuat semua logo tampil seragam tanpa terpotong */}
    <img
      src={src}
      alt='Logo klien'
      loading='lazy'
      draggable={false}
      className='h-14 w-full object-contain'
    />
  </li>
)