type FooterBottomBarProps = {
  left: string
  right: string
}

export const FooterBottomBar = ({ left, right }: FooterBottomBarProps) => (
  <div className='flex flex-col gap-3 border-t border-slate-200/20 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between'>
    <p>{left}</p>
    <p>{right}</p>
  </div>
)