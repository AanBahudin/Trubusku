import { LandingNavbar, Wrapper } from '../components'
import { FooterSection } from '@/modules/home/components'
import { Outlet } from 'react-router'
import { FaWhatsapp } from 'react-icons/fa'


const LandingLayout = () => {
  return (
    <Wrapper className='w-full lg:w-full relative'>
        <LandingNavbar />
        {/* <div className="fixed z-100 bg-[#25d366] rounded-full w-18 h-18 top-165 left-350 flex items-center justify-center animate-pulse duration-75">
          <FaWhatsapp className="w-10 h-10 fill-white" />
        </div> */}
        <Outlet />
        <FooterSection />
    </Wrapper>
  )
}

export default LandingLayout