import type { ReactNode } from 'react'

type ServicesEyebrowProps = {
  children: ReactNode
}

export const ServicesEyebrow = ({ children }: ServicesEyebrowProps) => (
  <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
    <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
    {children}
  </span>
)