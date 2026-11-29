import { TitlePage, Wrapper } from "@/shared/components"
import flowerPic from '@/assets/images/flower2.jpeg'


const LandingDetailProductPage = () => {
  return (
    <section className="w-full">
        <TitlePage />

        <Wrapper className="lg:w-[80%] mx-auto my-20 flex items-start justify-start gap-x-10">
            <main className="w-125 flex flex-col gap-y-3">
                <div className="w-full h-150">
                    <img src={flowerPic} className="w-full h-full object-cover rounded-xl" />
                </div>

                <div className="w-full flex items-center justify-start gap-x-4 overflow-x-scroll no-scrollbar ">
                    {Array.from({length: 6}).map((_, index: number) => {
                        return (
                            <div key={index} className="min-w-[100px] max-w-[200px] h-[60px]">
                                <img src={flowerPic} className="w-full h-full object-cover rounded" />
                            </div>
                        )
                    })}
                </div>
            </main>

            <main>
                <h1 className="text-primary-900 text-3xl ">Bunga Anggrek Bulan Purnama</h1>
            </main>
        </Wrapper>
    </section>
  )
}

export default LandingDetailProductPage