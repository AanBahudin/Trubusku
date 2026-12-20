type ProjectsHeaderProps = {
  badge: string
  title: string
  description: string
}

export const ProjectsHeader = ({ badge, title, description }: ProjectsHeaderProps) => (
  <header className='flex flex-col items-start gap-4'>
    <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
      <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
      {badge}
    </span>

    <h1 className='max-w-2xl text-3xl font-semibold leading-tight text-text-heading lg:text-5xl'>
      {title}
    </h1>

    <p className='max-w-xl text-sm leading-relaxed text-text-body lg:text-base'>
      {description}
    </p>
  </header>
)