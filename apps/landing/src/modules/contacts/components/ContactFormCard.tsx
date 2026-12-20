import { MessageCircle } from 'lucide-react'
import { contactPageContent } from '../data/contactPage'
import { useWhatsAppContactForm } from '../hooks/useWhatsAppContactForm'
import { ContactFormField, contactFieldClass } from './ContactFormField'

export const ContactFormCard = () => {
  const { name, message, isValid, setName, setMessage, submit } = useWhatsAppContactForm()
  const { form, limits } = contactPageContent

  return (
    <form
      onSubmit={submit}
      className='flex flex-col gap-6 rounded-3xl border border-slate-200 bg-background-card p-6 lg:p-10'
    >
      <h2 className='text-xl font-semibold text-text-heading lg:text-2xl'>{form.title}</h2>

      <ContactFormField id='contact-name' label={form.nameLabel}>
        <input
          id='contact-name'
          type='text'
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={limits.name}
          required
          autoComplete='name'
          placeholder={form.namePlaceholder}
          className={contactFieldClass}
        />
      </ContactFormField>

      <ContactFormField id='contact-message' label={form.messageLabel}>
        <textarea
          id='contact-message'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={limits.message}
          required
          rows={6}
          placeholder={form.messagePlaceholder}
          className={`${contactFieldClass} min-h-40 resize-y`}
        />
        <span className='self-end text-xs text-text-muted'>
          {message.length}/{limits.message}
        </span>
      </ContactFormField>

      <div className='flex flex-col gap-3'>
        <button
          type='submit'
          disabled={!isValid}
          className='flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-700 text-sm font-semibold text-white transition-colors hover:bg-primary-900 disabled:pointer-events-none disabled:opacity-50'
        >
          <MessageCircle className='h-4 w-4' />
          <span>{form.submitLabel}</span>
        </button>

        <p className='text-center text-xs text-text-muted'>{form.hint}</p>
      </div>
    </form>
  )
}