type FeaturesVisualProps = {
  src: string
  alt: string
}

export const FeaturesVisual = ({ src, alt }: FeaturesVisualProps) => (
  <div className='aspect-[16/10] w-full overflow-hidden rounded-2xl bg-secondary-50'>
    <img
      src={src}
      alt={alt}
      draggable={false}
      className='h-full w-full object-cover'
    />
  </div>
)