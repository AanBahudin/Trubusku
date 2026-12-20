import { MessageCircle, Phone } from 'lucide-react'
import type { FooterContent, FooterWhatsApp } from '../../data/footer'

type FooterContactListProps = {
  phone: FooterContent['contact']['phone']
  whatsapp: FooterWhatsApp[]
}

export const FooterContactList = ({ phone, whatsapp }: FooterContactListProps) => (
  <ul className='flex flex-col gap-4'>
    <li className='flex flex-col gap-1'>
      <a
        href={phone.href}
        className='group flex items-center gap-3 text-sm text-white transition-colors hover:text-primary-300'
      >
        <Phone className='h-4 w-4 shrink-0 text-primary-300' />
        <span>
          <span className='font-semibold'>{phone.value}</span>{' '}
          <span className='text-white/70'>{phone.label}</span>
        </span>
      </a>
      <p className='pl-7 text-xs text-white/60'>{phone.note}</p>
    </li>

    {whatsapp.map((item) => (
      <li key={item.id}>
        <a
          href={item.href}
          target='_blank'
          rel='noopener noreferrer'
          className='flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-primary-300'
        >
          <MessageCircle className='h-4 w-4 shrink-0 text-primary-300' />
          <span>
            {item.label}: {item.number}{' '}
            <span className='text-white/60'>(WhatsApp)</span>
          </span>
        </a>
      </li>
    ))}
  </ul>
)