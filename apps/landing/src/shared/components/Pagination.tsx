import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSearchParams } from 'react-router'

type PaginationProps = {
  totalPage: number
  leftSiblings?: number
  rightSiblings?: number
}

type PageItem = number | 'ellipsis'

const PAGE_PARAM = 'page'

// Nilai page dari URL dipastikan selalu bilangan bulat dalam rentang 1..totalPage
const parsePage = (value: string | null, totalPage: number) => {
  const parsed = Number(value)
  if (!Number.isInteger(parsed) || parsed < 1) return 1
  return Math.min(parsed, Math.max(totalPage, 1))
}

const getPageItems = (
  current: number,
  total: number,
  leftSiblings: number,
  rightSiblings: number
): PageItem[] => {
  if (total < 1) return []
  if (total === 1) return [1]

  const start = Math.max(2, current - leftSiblings)
  const end = Math.min(total - 1, current + rightSiblings)

  const items: PageItem[] = [1]

  if (start === 3) items.push(2)
  else if (start > 3) items.push('ellipsis')

  for (let page = start; page <= end; page++) items.push(page)

  if (end === total - 2) items.push(total - 1)
  else if (end < total - 2) items.push('ellipsis')

  items.push(total)
  return items
}

const Pagination = ({
  totalPage,
  leftSiblings = 2,
  rightSiblings = 2,
}: PaginationProps) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = parsePage(searchParams.get(PAGE_PARAM), totalPage)

  const goTo = (target: number) => {
    const next = Math.min(Math.max(target, 1), totalPage)
    if (next === page) return

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev)
      // Halaman 1 cukup ditandai dengan tidak adanya param, agar URL tetap bersih
      if (next === 1) params.delete(PAGE_PARAM)
      else params.set(PAGE_PARAM, String(next))
      return params
    })
  }

  const items = getPageItems(page, totalPage, leftSiblings, rightSiblings)

  return (
    <nav aria-label='Pagination' className='w-fit flex items-center justify-center gap-x-2'>
      <PaginationNavButton
        direction='prev'
        disabled={page <= 1}
        onClick={() => goTo(page - 1)}
      />

      {items.map((item, index) =>
        item === 'ellipsis' ? (
          <PaginationEllipsis key={`ellipsis-${index}`} />
        ) : (
          <PaginationItem
            key={item}
            active={item === page}
            onClick={() => goTo(item)}
          >
            {item}
          </PaginationItem>
        )
      )}

      <PaginationNavButton
        direction='next'
        disabled={page >= totalPage}
        onClick={() => goTo(page + 1)}
      />
    </nav>
  )
}

type PaginationNavButtonProps = {
  direction: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}

const PaginationNavButton = ({ direction, disabled, onClick }: PaginationNavButtonProps) => {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight

  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Halaman sebelumnya' : 'Halaman berikutnya'}
      className='w-10 h-10 rounded-xl flex items-center justify-center hover:bg-primary-100 active:bg-primary-300 disabled:opacity-40 disabled:pointer-events-none duration-150 ease-in-out'
    >
      <Icon className='stroke-secondary-700 hover:stroke-secondary-900 ease-in-out duration-150' />
    </button>
  )
}

type PaginationItemProps = {
  active: boolean
  onClick: () => void
  children: number
}

const PaginationItem = ({ active, onClick, children }: PaginationItemProps) => (
  <button
    type='button'
    onClick={onClick}
    aria-current={active ? 'page' : undefined}
    className={`w-10 h-10 rounded-lg text-sm flex items-center justify-center duration-150 ease-in-out ${
      active
        ? 'bg-primary-700 text-white font-semibold'
        : 'border border-slate-200 text-secondary-700 hover:bg-secondary-100 hover:border-transparent active:bg-primary-300'
    }`}
  >
    {children}
  </button>
)

const PaginationEllipsis = () => (
  <span className='w-10 h-10 flex items-center justify-center text-sm text-secondary-500 select-none'>
    ...
  </span>
)

export default Pagination