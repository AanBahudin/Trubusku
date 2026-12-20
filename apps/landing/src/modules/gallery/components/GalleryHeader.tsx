type GalleryHeaderProps = {
  badge: string
  title: string
  description: string
}

export const GalleryHeader = ({ badge, title, description }: GalleryHeaderProps) => (
  <header className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
    <div className='flex flex-col items-start gap-4'>
      <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
        <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
        {badge}
      </span>

      <h1 className='text-3xl font-semibold leading-tight text-text-heading lg:text-5xl'>
        {title}
      </h1>
    </div>

    <p className='max-w-xs text-sm leading-relaxed text-text-body lg:text-right'>
      {description}
    </p>
  </header>
)