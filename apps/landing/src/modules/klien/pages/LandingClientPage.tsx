import { Wrapper } from "@/shared/components"
import { logos } from "@/assets/images/logos"

const LandingClientPage = () => {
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

      <Wrapper className=" my-10">
        <main className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
          {logos.map((item, index: number) => {
            return (
              <div className=" w-[180px] h-[90px] lg:w-[200px] lg:h-[100px] xl:w-[300px] xl:h-[150px]  object-cover p-3 rounded-xl">
                <img key={index} src={item} className="w-full h-full object-contain" />
              </div>
            )
          })}
        </main>
      </Wrapper>
    </section>
  )
}

export default LandingClientPage