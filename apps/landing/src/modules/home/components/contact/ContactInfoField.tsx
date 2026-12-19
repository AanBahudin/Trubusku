import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type ContactInfoFieldProps = {
  label: string
  value: string
  icon: LucideIcon
  href?: string
  external?: boolean
}

const fieldClass =
  'flex items-start gap-3 rounded-xl border border-slate-200 bg-background px-4 py-3 text-sm leading-relaxed text-text-heading'

export const ContactInfoField = ({
  label,
  value,
  icon: Icon,
  href,
  external = false,
}: ContactInfoFieldProps) => {
  const content = (
    <>
      <Icon className='mt-0.5 h-4 w-4 shrink-0 text-primary-700' />
      <span>{value}</span>
    </>
  )

  return (
    <div className='flex flex-col gap-2'>
      <span className='text-sm font-medium text-text-body'>{label}</span>

      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={cn(fieldClass, 'transition-colors hover:bg-background-soft')}
        >
          {content}
        </a>
      ) : (
        <div className={fieldClass}>{content}</div>
      )}
    </div>
  )
}