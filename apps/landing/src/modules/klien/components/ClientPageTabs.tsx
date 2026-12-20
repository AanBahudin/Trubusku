import { cn } from '@/lib/utils'
import type { ClientTab } from '../data/clientPage'

type ClientPageTabsProps = {
  tabs: ClientTab[]
}

export const ClientPageTabs = ({ tabs }: ClientPageTabsProps) => (
  <nav aria-label='Navigasi halaman klien' className='border-b border-slate-200 pb-6'>
    <ul className='flex flex-wrap items-center gap-2'>
      {tabs.map((tab, index) => (
        <li key={tab.id}>
          <a
            href={`#${tab.id}`}
            className={cn(
              'inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-200',
              index === 0
                ? 'border-transparent bg-primary-300 text-primary-900'
                : 'border-slate-200 bg-background-card text-text-body hover:bg-primary-100'
            )}
          >
            {tab.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
)