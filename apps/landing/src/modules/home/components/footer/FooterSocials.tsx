import { SocialIcon } from '@/modules/home/components/contact/SocialIcon'
import type { FooterSocial } from '../../data/footer'

type FooterSocialsProps = {
  items: FooterSocial[]
}

export const FooterSocials = ({ items }: FooterSocialsProps) => (
  <ul className='flex items-center gap-3'>
    {items.map((item) => (
      <li key={item.id}>
        <a
          href={item.url}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={item.label}
          className='flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-primary-300 hover:text-primary-900'
        >
          <SocialIcon id={item.id} className='h-4 w-4' />
        </a>
      </li>
    ))}
  </ul>
)