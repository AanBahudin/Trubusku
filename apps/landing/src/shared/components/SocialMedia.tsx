import { FaInstagram, FaTiktok, FaXTwitter } from 'react-icons/fa6'
import { FaFacebookSquare } from 'react-icons/fa'
import { cn } from '@/lib/utils'

interface SocialMediaInterface {
    className?: string
}

const SocialMedia = ({className} : SocialMediaInterface) => {
  return (
    <section className={cn('flex items-center justify-center gap-x-4', className)}>
        <div className='p-2 rounded-lg bg-primary-50 group hover:bg-primary-100 ease-in-out duration-200'>
            <FaInstagram className='w-6 h-6 fill-primary-700 ' />
        </div>

        <div className='p-2 rounded-lg bg-primary-50 group hover:bg-primary-100 ease-in-out duration-200'>
            <FaXTwitter className='w-6 h-6 fill-primary-700 ' />
        </div>

        <div className='p-2 rounded-lg bg-primary-50 group hover:bg-primary-100 ease-in-out duration-200'>
            <FaFacebookSquare className='w-6 h-6 fill-primary-700 ' />
        </div>

        <div className='p-2 rounded-lg bg-primary-50 group hover:bg-primary-100 ease-in-out duration-200'>
            <FaTiktok className='w-6 h-6 fill-primary-700 ' />
        </div>
    </section>
  )
}

export default SocialMedia