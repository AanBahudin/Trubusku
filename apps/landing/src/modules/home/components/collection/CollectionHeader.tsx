type CollectionHeaderProps = {
  title: string
  description: string
}

export const CollectionHeader = ({ title, description }: CollectionHeaderProps) => (
  <header className='flex flex-col items-center gap-4 text-center'>
    <h2 className='text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
      {title}
    </h2>

    <p className='max-w-2xl text-sm leading-relaxed text-text-body lg:text-base'>
      {description}
    </p>
  </header>
)