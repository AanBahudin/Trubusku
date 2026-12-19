type FaqHeaderProps = {
  watermark: string
  titleLead: string
  titleMuted: string
  description: string
}

export const FaqHeader = ({ watermark, titleLead, titleMuted, description }: FaqHeaderProps) => (
  <header className='relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
    {/* Watermark di latar, tidak bisa diklik dan disembunyikan dari screen reader */}
    <span
      aria-hidden='true'
      className='pointer-events-none absolute -right-2 -top-8 select-none whitespace-nowrap text-[7rem] font-bold leading-none text-secondary-100 lg:-top-16 lg:text-[12rem]'
    >
      {watermark}
    </span>

    <h2 className='relative max-w-xl text-3xl font-semibold leading-tight text-text-heading lg:text-5xl'>
      {titleLead}
      <span className='block text-text-muted'>{titleMuted}</span>
    </h2>

    <p className='relative max-w-xs text-sm leading-relaxed text-text-body lg:text-right'>
      {description}
    </p>
  </header>
)