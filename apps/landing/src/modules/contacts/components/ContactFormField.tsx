import type { ReactNode } from 'react'

export const contactFieldClass =
  'w-full rounded-xl border border-slate-200 bg-background px-4 py-3 text-sm text-text-heading placeholder:text-text-muted transition-colors focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100'

type ContactFormFieldProps = {
  id: string
  label: string
  children: ReactNode
}

export const ContactFormField = ({ id, label, children }: ContactFormFieldProps) => (
  <div className='flex flex-col gap-2'>
    <label htmlFor={id} className='text-sm font-medium text-text-body'>
      {label}
    </label>
    {children}
  </div>
)