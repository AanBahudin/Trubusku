import type { ContactInfoItem } from '../data/contactPage'
import { ContactInfoRow } from './ContactInfoRow'

type ContactInfoListProps = {
  items: ContactInfoItem[]
}

export const ContactInfoList = ({ items }: ContactInfoListProps) => (
  <ul className='flex flex-col border-t border-slate-200'>
    {items.map((item) => (
      <ContactInfoRow key={item.id} item={item} />
    ))}
  </ul>
)