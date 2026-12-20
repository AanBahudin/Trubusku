import type { ContactInfoItem } from '../data/contactPage'

type ContactInfoRowProps = {
  item: ContactInfoItem
}

export const ContactInfoRow = ({ item }: ContactInfoRowProps) => {
  const Icon = item.icon

  const content = (
    <>
      <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-100'>
        <Icon className='h-5 w-5 stroke-primary-700' />
      </span>

      <span className='flex flex-col gap-0.5'>
        <span className='text-sm font-semibold text-text-heading'>{item.title}</span>
        <span className='text-sm text-text-body'>{item.value}</span>
      </span>
    </>
  )

  return (
    <li className='border-b border-slate-200 py-5'>
      {item.href ? (
        <a href={item.href} className='flex items-center gap-4 transition-colors hover:text-primary-700'>
          {content}
        </a>
      ) : (
        <div className='flex items-center gap-4'>{content}</div>
      )}
    </li>
  )
}