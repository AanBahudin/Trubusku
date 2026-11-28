import logo from '@/assets/images/trubusku.png'
import { Wrapper } from "@/shared/components"
import ProductLayoutButtons from "@/shared/components/ProductLayoutButtons"
import aboutPic from '@/assets/images/House.jpeg'
import { CalendarDays, MapPin, Pin } from 'lucide-react'

const LandingPortfolioPage = () => {

  const categories = ['Landscape', 'Garden', 'Planting']

  return (
    <section>
      <Wrapper className='w-full lg:w-full bg-background pt-20 pb-40'>
        <section className='w-[80%] mx-auto flex justify-between items-center'>
          <main>
            <h2 className='text-2xl text-primary-700'>Klient Kami</h2>
            <h2 className='text-3xl lg:text-4xl font-bold text-primary-900'>Kami Hadir Menghadirkan Keindahan Alam di Setiap Ruang</h2>
          </main>
        </section>
      </Wrapper>

      <Wrapper className="my-20">
        <main className="flex items-center justify-between w-full">
          <h2 className='text md:text-xl text-primary-700'>Projects</h2>
          <ProductLayoutButtons />
        </main>
      </Wrapper>

      <Wrapper className="my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({length: 8}).map((_, index: number) => {
          return (
            <main key={index} className=" rounded-xl bg-background-card border p-2 border-slate-200 group hover:drop-shadow-2xl duration-200">

              {/* header */}
              <div className="w-full  flex items-center justify-between">
                {/* left section */}
                <main className='flex items-center justify-center gap-x-2'>
                  {/* picture */}
                  <main className="h-10 w-10 rounded-full">
                    <img src={logo} className="w-full h-full object-cover" />
                  </main>

                  {/* title */}
                  <main>
                    <h5 className='text-xs font-semibold'>Landscape Styling</h5>
                    <h5 className='text-xs text-secondary-500'>08 Mar. 2026</h5>

                  </main>
                </main>

                {/* right section */}
                <section>
                  <h4 className='text-[10px] px-2 py-1 text-medium text-primary-700 bg-primary-100 rounded-lg'>Completed</h4>
                </section>
              </div>

              {/* image */}
              <div className='w-full h-[140px] my-3'>
                <img src={aboutPic} className='w-full h-full rounded object-cover' />
              </div>

              {/* main title */}
              <h4 className='text-primary-900 font-bold'>PLTU Suralaya Main Garden</h4>
              <p className='text-xs text-secondary-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

              {/* tags/cateogries */}
              <div className='w-full flex items-center justify-start my-3 gap-2'>
                {categories.map((item: string, index: number) => (
                  <p key={index} className='text-[10px] px-2 py-0.5 rounded-lg bg-primary-100 border border-slate-200 text-secondary-900'>{item}</p>
                ))}
              </div>

              {/* additiona info */}
              <div className='w-full flex flex-col gap-y-2  text-[10px] text-secondary-500'>
                <main className='flex gap-x-2 items-center justify-start grow-0'>
                  <CalendarDays className='w-3.5 h-3.5 stroke-secondary-500' />
                  <p>20 Days</p>
                </main>
                <main className='flex gap-x-2 items-center justify-start grow-0'>
                  <MapPin className='w-3.5 h-3.5 stroke-secondary-500' />
                  <p>Cilegon, Merak</p>
                </main>
              </div>

            </main>
          )
        })}
      </Wrapper>
    </section>
  )
}

export default LandingPortfolioPage