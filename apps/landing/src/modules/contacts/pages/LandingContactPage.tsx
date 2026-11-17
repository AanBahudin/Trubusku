import { Wrapper } from "@/shared/components"
import { Mail } from "lucide-react"
import { contactData } from "../utils/socialMediaData"

const LandingContactPage = () => {
  return (
    <section>
      <Wrapper className='w-full lg:w-full bg-background pt-20 pb-40'>
        <section className='w-[80%] mx-auto flex justify-between items-center'>
          <main>
            <h2 className='text-2xl text-primary-700'>Solusi Hijau Terbaik Untuk Anda</h2>
            <h2 className='text-3xl lg:text-4xl font-bold text-primary-900'>Kami Hadir Menghadirkan Keindahan Alam di Setiap Ruang</h2>
          </main>
        </section>
      </Wrapper>

      <section className="w-full my-10">
        {/* card */}
        <main className="w-[50%] mx-auto min-h-[30vh] border-2 border-slate-200 rounded-2xl bg-white flex items-center justify-center flex-col gap-y-4 py-16">
          <div className="w-15 h-15 rounded-xl bg-primary-300/90 flex items-center justify-center">
            <Mail className="stroke-white w-10 h-10"/>
          </div>
          <h3 className="text-2xl text-primary-900 font-bold">Terhubung Dengan Kami</h3>
          <p className="text-sm text-center text-secondary-500 w-[80%]">Kami membantu menghadirkan keindahan alam ke setiap ruang melalui tanaman, batu alam, dan layanan pembuatan taman </p>

          <main className="w-full flex items-center justify-center gap-x-8">
            <p className="text-xs bg-primary-300/50 px-4 rounded-xl py-1 flex items-center justify-center gap-x-3 text-secondary-700 font-medium"> <div className="w-2 h-2 bg-primary-500 animate-pulse rounded-full"></div> Tersedia 24/7</p>
            <p className="text-xs bg-primary-300/50 px-4 rounded-xl py-1 flex items-center justify-center gap-x-3 text-secondary-700 font-medium"> <div className="w-2 h-2 bg-primary-500 animate-pulse rounded-full"></div> Respon Cepat</p>
          </main>
        </main>

      </section>

      <Wrapper className="w-full flex flex-col gap-y-15 my-20">
          {contactData.map((item: any, index: number) => {
            return (
              <main className="w-full" key={index}>
                <h3 className="text-3xl text-primary-900 font-bold mb-6">{item.type}</h3>

                {/* card */}
                <div className="w-full grid grid-cols-3 gap-5">
                  {item.data.map((subItem: any, index: number) => {
                    return (
                      <main key={index}>
                        <div className=" border-2 border-slate-200 rounded-2xl min-h-[20vh] bg-background-card flex items-start justify-center p-5 flex-col transition-all duration-150 hover:border-primary-400 hover:-translate-y-1 hover:shadow-2xl">
                          <div className="w-10 h-10 rounded-md bg-primary-300/90 flex items-center justify-center gap-y-3">
                            <subItem.icon className={`${typeof subItem.icon === 'function' ? 'fill-white' : 'stroke-white'} w-5 h-5`}/>
                          </div>
                          <h3 className="text-xl text-primary-900 font-semibold mt-1 mb-2">{subItem.title}</h3>
                          <p className="text-sm text-secondary-500 w-[80%]">{subItem.value}</p>
                        </div>
                      </main>
                    )
                  })}  
                </div>
              </main>
            )
          })}
      </Wrapper>
    </section>
  )
}

export default LandingContactPage