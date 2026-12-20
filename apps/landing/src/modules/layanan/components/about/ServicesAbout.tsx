import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { siteContact } from '@/shared/config/site'
import type { ServicesPageContent } from '../../data/servicesPage'
import { ServicesEyebrow } from '../ServicesEyebrow'

type ServicesAboutProps = {
  content: ServicesPageContent['about']
}

export const ServicesAbout = ({ content }: ServicesAboutProps) => (
  <section className='grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16'>
    <div className='relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-secondary-50 lg:aspect-[5/6]'>
      <img
        src={content.image}
        alt={content.imageAlt}
        draggable={false}
        className='h-full w-full object-cover'
      />

      <div className='absolute inset-x-4 bottom-4 rounded-2xl border border-slate-200 bg-background-card/90 p-5 backdrop-blur-md lg:inset-x-6 lg:bottom-6'>
        <p className='text-sm font-semibold text-text-heading'>{content.caption.title}</p>
        <p className='mt-1 text-xs leading-relaxed text-text-body'>{content.caption.description}</p>
      </div>
    </div>

    <div className='flex flex-col items-start gap-6'>
      <ServicesEyebrow>{content.badge}</ServicesEyebrow>

      <h1 className='text-3xl font-semibold leading-tight text-text-heading lg:text-5xl'>
        {content.title}
      </h1>

      <div className='flex flex-col gap-4'>
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph} className='text-sm leading-relaxed text-text-body lg:text-base'>
            {paragraph}
          </p>
        ))}
      </div>

      <div className='flex flex-wrap gap-3 pt-2'>
        <Link
          to={content.primaryCta.to}
          className='inline-flex h-12 items-center gap-2 rounded-xl bg-primary-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-900'
        >
          <span>{content.primaryCta.label}</span>
          <ArrowRight className='h-4 w-4' strokeWidth={2.5} />
        </Link>

        <a
          href={`https://wa.me/${siteContact.whatsappNumber}`}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-background-card px-6 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100'
        >
          <MessageCircle className='h-4 w-4' />
          <span>{content.secondaryCta.label}</span>
        </a>
      </div>
    </div>
  </section>
)