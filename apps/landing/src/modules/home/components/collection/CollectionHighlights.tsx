import type { CollectionHighlight } from '../../data/collection'

type CollectionHighlightsProps = {
  items: CollectionHighlight[]
}

export const CollectionHighlights = ({ items }: CollectionHighlightsProps) => (
  <ul className='grid grid-cols-1 gap-6 border-b border-slate-200 pb-10 sm:grid-cols-2 lg:grid-cols-4'>
    {items.map(({ id, icon: Icon, title, description }) => (
      <li key={id} className='flex items-start gap-3'>
        <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100'>
          <Icon className='h-5 w-5 stroke-primary-700' />
        </span>

        <div className='flex flex-col gap-0.5'>
          <p className='text-sm font-semibold text-text-heading'>{title}</p>
          <p className='text-xs leading-relaxed text-text-muted'>{description}</p>
        </div>
      </li>
    ))}
  </ul>
)