type HighlightStatCardProps = {
  label: string
  tag: string
  value: string
  description: string
}

export const HighlightStatCard = ({ label, tag, value, description }: HighlightStatCardProps) => (
  <article className='flex min-h-80 flex-col justify-between gap-8 rounded-3xl bg-highlight p-6 lg:p-8'>
    <div className='flex flex-col items-start gap-4'>
      <h3 className='text-base font-semibold text-primary-900'>{label}</h3>
      <span className='rounded-full border border-slate-200 bg-background-card px-3 py-1 text-xs font-medium text-primary-900'>
        {tag}
      </span>
    </div>

    <div className='flex flex-col gap-3'>
      <p className='text-6xl font-semibold leading-none text-primary-900'>{value}</p>
      <p className='max-w-xs text-sm leading-relaxed text-primary-900/75'>{description}</p>
    </div>
  </article>
)