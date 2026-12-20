import { Button, Wrapper } from "@/shared/components"
import ctaimg from '@/assets/images/CTA.jpeg'
import { MoveRight } from "lucide-react"
import { Link } from "react-router"

const HomeCTA = () => {
  return (
    <Wrapper className="w-full lg:w-full py-10 lg:py-20">
      <section className='w-[90%] lg:w-[80%] h-fit lg:max-h-40 overflow-hidden text-white flex flex-row items-center justify-between bg-background-soft border border-slate-200 object-cover object-center bg-no-repeat mx-auto rounded-xl min-h-[40vh] '>
        
        <main className="flex-1 py-5 lg:py-5 px-8">
          <h2 className="text-primary-700 mb-2">Buat Taman Kamu Sendiri</h2>
          <h1 className="text-3xl xl:text-4xl font-semibold text-primary-900">Andalkan Kami Pada Kebutuhan Anda!</h1>
          <p className="text-sm text-secondary-700 mt-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit accusantium, nesciunt doloremque nostrum eveniet, repudiandae repellendus vero quia nobis culpa molestias. Numquam minus facilis odio veniam molestiae adipisci perspiciatis atque?</p>

          <Link to='/kontak'>
            <Button className="mt-6 text-sm flex items-center justify-center gap-x-4">
              <span>Bergabung Sekarang</span>
              <MoveRight size={14} strokeWidth={3} />
            </Button>
          </Link>
        </main>

        <div className="hidden xl:flex w-3/8 max-h-full self-stretch bg-black overflow-hidden">
          <img src={ctaimg} alt="" className="w-full object-cover object-center self-end" />
        </div>
      </section>
    </Wrapper>
  )
}

export default HomeCTA