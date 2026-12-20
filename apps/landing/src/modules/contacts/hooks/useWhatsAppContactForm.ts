import { useState, type FormEvent } from 'react'
import { siteContact } from '@/shared/config/site'
import { buildWhatsAppUrl } from '../utils/buildWhatsAppUrl'

export const useWhatsAppContactForm = () => {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const isValid = name.trim().length > 0 && message.trim().length > 0

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValid) return

    const url = buildWhatsAppUrl({
      number: siteContact.whatsappNumber,
      name: name.trim(),
      message: message.trim(),
    })

    // Dipanggil langsung dari klik user, sehingga jarang diblokir pop-up blocker
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return { name, message, isValid, setName, setMessage, submit }
}