import { Mail, MapPin } from 'lucide-react'
import type { ContactContent } from '../../data/contact'
import { ContactHeader } from './ContactHeader'
import { ContactInfoField } from './ContactInfoField'
import { ContactSocialButtons } from './ContactSocialButtons'

type ContactDetailsProps = {
  content: ContactContent
}

export const ContactDetails = ({ content }: ContactDetailsProps) => (
  <div className='mx-auto flex w-full max-w-md flex-col gap-6'>
    <ContactHeader
      brandName={content.brandName}
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
    />

    <div className='flex flex-col gap-4'>
      <ContactInfoField
        label='Email'
        value={content.email}
        icon={Mail}
        href={`mailto:${content.email}`}
      />

      <ContactInfoField
        label='Lokasi Kami'
        value={content.address}
        icon={MapPin}
        href={content.location.url}
        external
      />
    </div>

    <a
      href={`mailto:${content.email}`}
      className='flex h-12 items-center justify-center gap-2 rounded-xl bg-primary-900 text-sm font-semibold text-white transition-colors hover:bg-primary-700'
    >
      <Mail className='h-4 w-4' />
      <span>{content.primaryCtaLabel}</span>
    </a>

    <ContactSocialButtons title={content.socialsTitle} items={content.socials} />
  </div>
)