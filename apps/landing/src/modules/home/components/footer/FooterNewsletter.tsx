import type { FooterContent } from '../../data/footer'

type FooterNewsletterProps = {
  content: FooterContent['newsletter']
}

export const FooterNewsletter = ({ content }: FooterNewsletterProps) => (
  <div className='flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between'>
    <div className='flex flex-col gap-2'>
      <h2 className='text-2xl font-semibold text-white lg:text-3xl'>{content.title}</h2>
      <p className='max-w-md text-sm leading-relaxed text-white/70'>{content.description}</p>
    </div>

    <form
      className='flex w-full items-center gap-2 rounded-full border border-slate-200/30 bg-white/5 p-1.5 lg:w-auto lg:min-w-[24rem]'
      onSubmit={(e) => e.preventDefault()}
    >
      <label htmlFor='footer-email' className='sr-only'>
        Email
      </label>
      <input
        id='footer-email'
        type='email'
        required
        placeholder={content.placeholder}
        className='h-10 min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/50 focus:outline-none'
      />
      <button
        type='submit'
        className='h-10 shrink-0 rounded-full bg-primary-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-300 hover:text-primary-900'
      >
        {content.cta}
      </button>
    </form>
  </div>
)