import type { ContactSocial } from '../../data/contact'
import { SocialIcon } from './SocialIcon'

type ContactSocialButtonsProps = {
  title: string
  items: ContactSocial[]
}

export const ContactSocialButtons = ({ title, items }: ContactSocialButtonsProps) => (
  <div className='flex flex-col gap-4'>
    <div className='flex items-center gap-4'>
      <span className='h-px flex-1 bg-slate-200' />
      <span className='text-xs text-text-muted'>{title}</span>
      <span className='h-px flex-1 bg-slate-200' />
    </div>

    <ul className='grid grid-cols-2 gap-3'>
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={item.url}
            target='_blank'
            rel='noopener noreferrer'
            className='flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-background-soft text-sm font-semibold text-text-heading transition-colors hover:bg-primary-100'
          >
            <SocialIcon id={item.id} className='h-4 w-4 text-primary-700' />
            <span>{item.label}</span>
          </a>
        </li>
      ))}
    </ul>
  </div>
)