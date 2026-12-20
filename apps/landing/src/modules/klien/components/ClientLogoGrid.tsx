import { ClientLogoTile } from './ClientLogoTile'

type ClientLogoGridProps = {
  logos: string[]
}

export const ClientLogoGrid = ({ logos }: ClientLogoGridProps) => (
  <ul className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
    {logos.map((src) => (
      <ClientLogoTile key={src} src={src} />
    ))}
  </ul>
)