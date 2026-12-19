type TestimonialAvatarProps = {
  name: string
  src?: string
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

export const TestimonialAvatar = ({ name, src }: TestimonialAvatarProps) =>
  src ? (
    <img
      src={src}
      alt={name}
      draggable={false}
      className='h-10 w-10 shrink-0 rounded-full object-cover'
    />
  ) : (
    <span
      aria-hidden='true'
      className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700'
    >
      {getInitials(name)}
    </span>
  )