import { Flower2 } from 'lucide-react'

type ContactHeaderProps = {
  brandName: string
  eyebrow: string
  title: string
  description: string
}

export const ContactHeader = ({ brandName, eyebrow, title, description }: ContactHeaderProps) => (
  <header className='flex flex-col items-center gap-3 text-center'>
    <span className='flex items-center gap-2 text-base font-semibold text-text-heading'>
      <span className='flex h-9 w-9 items-center justify-center rounded-full bg-primary-100'>
        <Flower2 className='h-5 w-5 text-primary-700' />
      </span>
      <span>{brandName}</span>
    </span>

    <span className='mt-4 text-xs font-medium uppercase tracking-widest text-primary-700'>
      {eyebrow}
    </span>

    <h2 className='text-2xl font-semibold leading-tight text-text-heading lg:text-3xl'>
      {title}
    </h2>

    <p className='text-sm leading-relaxed text-text-muted'>{description}</p>
  </header>
)