import type { ClientSector } from '../data/clientPage'
import { ClientSectorCard } from './ClientSectorCard'

type ClientSectorCardsProps = {
  items: ClientSector[]
}

export const ClientSectorCards = ({ items }: ClientSectorCardsProps) => (
  <ul className='grid grid-cols-1 gap-4 md:grid-cols-3'>
    {items.map((item) => (
      <ClientSectorCard key={item.id} item={item} />
    ))}
  </ul>
)