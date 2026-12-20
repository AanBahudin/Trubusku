type HighlightMediaCardProps = {
  value: string
  description: string
  image: string
}

export const HighlightMediaCard = ({ value, description, image }: HighlightMediaCardProps) => (
  <article className='relative min-h-80 overflow-hidden rounded-3xl border border-slate-200 bg-secondary-50'>
    <img
      src={image}
      alt=''
      draggable={false}
      className='absolute inset-0 h-full w-full object-cover'
    />

    <div className='absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent' />

    <div className='absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 lg:p-8'>
      <p className='text-6xl font-semibold leading-none text-white'>{value}</p>
      <p className='max-w-xs text-sm leading-relaxed text-white/85'>{description}</p>
    </div>
  </article>
)