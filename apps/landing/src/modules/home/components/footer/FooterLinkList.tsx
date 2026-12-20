import { Link } from 'react-router'
import type { FooterLink } from '../../data/footer'

type FooterLinkListProps = {
  items: FooterLink[]
}

export const FooterLinkList = ({ items }: FooterLinkListProps) => (
  <ul className='flex flex-col gap-3'>
    {items.map((item) => (
      <li key={item.id}>
        <Link
          to={item.to}
          className='text-sm text-white/80 transition-colors hover:text-primary-300'
        >
          {item.label}
        </Link>
      </li>
    ))}
  </ul>
)