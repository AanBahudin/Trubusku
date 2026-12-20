import type { FooterContent } from '../../data/footer'

type FooterBrandProps = {
  brand: FooterContent['brand']
}

export const FooterBrand = ({ brand }: FooterBrandProps) => (
  <div className='flex flex-col items-start gap-5 sm:col-span-2 lg:col-span-1'>
    {/* Logo sementara dengan teks. Ganti dengan <img> jika file logo sudah tersedia */}
    <div className='flex flex-col'>
      <span className='text-3xl font-semibold tracking-wide text-white'>{brand.name}</span>
      <span className='text-xs italic text-primary-100'>{brand.tagline}</span>
      <span className='text-xs italic text-primary-100'>{brand.subtitle}</span>
    </div>

    <p className='max-w-xs text-sm leading-relaxed text-white/70'>{brand.description}</p>
  </div>
)