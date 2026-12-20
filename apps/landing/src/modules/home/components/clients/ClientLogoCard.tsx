type ClientLogoCardProps = {
  src: string
}

export const ClientLogoCard = ({ src }: ClientLogoCardProps) => (
  <div className='flex h-24 w-44 items-center justify-center rounded-xl border border-slate-200 bg-background-card px-6 transition-shadow duration-300 hover:shadow-md lg:w-52'>
    {/* Semua logo masuk ke kotak berukuran sama, lalu menyesuaikan diri tanpa terpotong */}
    <img
      src={src}
      alt='Logo klien'
      draggable={false}
      className='h-12 w-full object-contain lg:h-14'
    />
  </div>
)