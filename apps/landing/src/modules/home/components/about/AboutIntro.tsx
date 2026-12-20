type AboutIntroProps = {
  badge: string
  title: string
  paragraphs: string[]
}

export const AboutIntro = ({ badge, title, paragraphs }: AboutIntroProps) => (
  <header className='flex flex-col items-start gap-6'>
    <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary-700'>
      <span className='h-1.5 w-1.5 rounded-full bg-primary-500' />
      {badge}
    </span>

    <h2 className='text-3xl font-semibold leading-tight text-text-heading lg:text-4xl'>
      {title}
    </h2>

    <div className='flex flex-col gap-4'>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className='text-sm leading-relaxed text-text-body lg:text-base'>
          {paragraph}
        </p>
      ))}
    </div>
  </header>
)