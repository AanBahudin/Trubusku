import type { ReactNode } from 'react'

type FooterColumnProps = {
  title: string
  children: ReactNode
}

export const FooterColumn = ({ title, children }: FooterColumnProps) => (
  <div className='flex flex-col gap-5'>
    <h3 className='text-xs font-semibold uppercase tracking-widest text-white/60'>{title}</h3>
    {children}
  </div>
)