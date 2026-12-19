import type { ContactSocialId } from '../../data/contact'

type SocialIconProps = {
  id: ContactSocialId
  className?: string
}

const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const SocialIcon = ({ id, className }: SocialIconProps) => {
  switch (id) {
    case 'instagram':
      return (
        <svg {...baseProps} className={className}>
          <rect x='3' y='3' width='18' height='18' rx='5' />
          <circle cx='12' cy='12' r='4' />
          <circle cx='17.5' cy='6.5' r='0.6' fill='currentColor' />
        </svg>
      )
    case 'x':
      return (
        <svg {...baseProps} className={className}>
          <path d='M4 4l16 16M20 4L4 20' />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...baseProps} className={className}>
          <rect x='3' y='3' width='18' height='18' rx='4' />
          <path d='M15.5 8H14c-.8 0-1.5.7-1.5 1.5V11h3l-.4 3H12.5v5' />
        </svg>
      )
    case 'tiktok':
      return (
        <svg {...baseProps} className={className}>
          <path d='M14.5 3v12.2a3.3 3.3 0 1 1-3.3-3.3' />
          <path d='M14.5 3c.3 2.6 1.9 4.2 4.5 4.5' />
        </svg>
      )
  }
}