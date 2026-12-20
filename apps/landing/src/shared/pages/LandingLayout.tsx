import { LandingNavbar, Wrapper } from '../components'
import { Outlet } from 'react-router'
import { FaWhatsapp } from 'react-icons/fa'
import { SiteFooter } from '../../modules/home/components/footer/SiteFooter'


const LandingLayout = () => {
  return (
    <Wrapper className='w-full lg:w-full relative'>
        <LandingNavbar />
        <div className="fixed z-100 bg-[#25d366] rounded-full w-18 h-18 top-165 left-350 flex items-center justify-center animate-pulse duration-75">
          <FaWhatsapp className="w-10 h-10 fill-white" />
        </div>
        <Outlet />
        <SiteFooter />
    </Wrapper>
  )
}

export default LandingLayout