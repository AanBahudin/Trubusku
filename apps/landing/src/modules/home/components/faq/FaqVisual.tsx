type FaqVisualProps = {
  src: string
  alt: string
  caption: {
    title: string
    description: string
  }
}

export const FaqVisual = ({ src, alt, caption }: FaqVisualProps) => (
  <figure className='relative min-h-[28rem] overflow-hidden rounded-3xl bg-secondary-50'>
    <img
      src={src}
      alt={alt}
      draggable={false}
      className='absolute inset-0 h-full w-full object-cover'
    />

    <figcaption className='absolute inset-x-4 bottom-4 rounded-2xl border border-slate-200 bg-background-card/90 p-5 backdrop-blur-md lg:inset-x-6 lg:bottom-6 lg:max-w-sm'>
      <span
        aria-hidden='true'
        className='absolute right-4 top-4 h-2.5 w-2.5 animate-pulse rounded-full bg-primary-300'
      />

      <p className='pr-6 text-sm font-semibold text-text-heading'>{caption.title}</p>
      <p className='mt-2 text-xs leading-relaxed text-text-body'>{caption.description}</p>
    </figcaption>
  </figure>
)