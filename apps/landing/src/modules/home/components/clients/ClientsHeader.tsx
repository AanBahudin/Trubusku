type ClientsHeaderProps = {
  badge: string
  title: string
  description: string
}

export const ClientsHeader = ({ badge, title, description }: ClientsHeaderProps) => (
  <header className='flex flex-col items-center gap-4 text-center'>
    <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
      <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
      {badge}
    </span>

    <h2 className='max-w-2xl text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
      {title}
    </h2>

    <p className='max-w-xl text-sm leading-relaxed text-text-body lg:text-base'>
      {description}
    </p>
  </header>
)