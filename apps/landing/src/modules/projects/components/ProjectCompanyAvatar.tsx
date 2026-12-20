type ProjectCompanyAvatarProps = {
  name: string
  logo?: string
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

// Jika logo belum ada, tampilkan inisial nama perusahaan
export const ProjectCompanyAvatar = ({ name, logo }: ProjectCompanyAvatarProps) =>
  logo ? (
    <img
      src={logo}
      alt={`Logo ${name}`}
      draggable={false}
      className='h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover'
    />
  ) : (
    <span
      aria-hidden='true'
      className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-primary-100 text-xs font-semibold text-primary-700'
    >
      {getInitials(name)}
    </span>
  )