import { AnimatedCounters } from '@/shared/components'
import type { AboutStat } from '../../data/about'

type AboutStatCardProps = {
  stat: AboutStat
}

export const AboutStatCard = ({ stat }: AboutStatCardProps) => (
  <li className='flex flex-col gap-2 border-t border-slate-200 py-8'>
    {/* Angka naik dari 1 sampai nilai akhir saat section masuk ke layar */}
    <AnimatedCounters
      end={stat.value}
      suffix={stat.suffix}
      className='text-4xl font-semibold text-primary-700 lg:text-5xl'
    />

    <p className='max-w-56 text-sm leading-relaxed text-text-body'>{stat.label}</p>
  </li>
)