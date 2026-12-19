import { AnimatedCounters } from '@/shared/components'

type SolutionsPreviewProps = {
  image: string
  imageAlt: string
  stat: {
    value: number
    suffix: string
    label: string
  }
}

export const SolutionsPreview = ({ image, imageAlt, stat }: SolutionsPreviewProps) => (
  <div className='relative min-h-80 overflow-hidden rounded-2xl lg:min-h-112'>
    <img
      src={image}
      alt={imageAlt}
      draggable={false}
      className='absolute inset-0 h-full w-full object-cover'
    />

    <div className='absolute inset-x-4 bottom-4 rounded-2xl border border-slate-200 bg-white/20 px-6 py-5 text-center text-white backdrop-blur-md lg:inset-x-8 lg:bottom-8'>
      <AnimatedCounters
        end={stat.value}
        suffix={stat.suffix}
        className='text-4xl font-semibold lg:text-5xl'
      />
      <p className='mt-1 text-sm text-white/85'>{stat.label}</p>
    </div>
  </div>
)