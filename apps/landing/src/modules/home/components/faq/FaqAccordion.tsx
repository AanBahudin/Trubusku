import { useState } from 'react'
import type { FaqItem } from '../../data/faq'
import { FaqAccordionItem } from './FaqAccordionItem'

type FaqAccordionProps = {
  items: FaqItem[]
}

export const FaqAccordion = ({ items }: FaqAccordionProps) => {
  // Item pertama terbuka saat awal, sesuai referensi
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <ul className='flex flex-col gap-3'>
      {items.map((item, index) => (
        <FaqAccordionItem
          key={item.id}
          item={item}
          index={index}
          isOpen={openId === item.id}
          onToggle={() => handleToggle(item.id)}
        />
      ))}
    </ul>
  )
}