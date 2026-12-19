import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type MarqueeDirection = 'ltr' | 'rtl'

const MASK =
  '[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]'

const animationClass: Record<MarqueeDirection, string> = {
  ltr: 'animate-marquee-ltr',
  rtl: 'animate-marquee-rtl',
}

type MarqueeRowProps<T> = {
  items: T[]
  direction: MarqueeDirection
  getKey: (item: T) => string
  renderItem: (item: T) => ReactNode
  className?: string
}

// Dua grup identik dengan gap dan padding kanan yang sama, sehingga geser -50% pas dengan satu grup
const MarqueeRow = <T,>({
  items,
  direction,
  getKey,
  renderItem,
  className,
}: MarqueeRowProps<T>) => {
  const renderGroup = (isDuplicate: boolean) => (
    <ul aria-hidden={isDuplicate || undefined} className='flex shrink-0 gap-4 pr-4'>
      {items.map((item) => (
        <li key={getKey(item)} className='shrink-0'>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  )

  return (
    <div className={cn('group overflow-hidden', MASK, className)}>
      <div
        className={cn(
          'flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none',
          animationClass[direction]
        )}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  )
}

export default MarqueeRow