import HomeProductCard from "@/modules/home/components/HomeProductCard"
import { Pagination, TitlePage, Wrapper } from "@/shared/components"
import InputForm from "@/shared/components/InputForm"
import { Funnel, Search } from "lucide-react"
import { ProductFilter } from "../components"
import { NavLink } from "react-router"

const LandingProductPage = () => {
  
  const tipeProdukFilter = ["Semua", "Tanaman", "Pot dan Wadah", "Material & Dekorasi", "Perlengkapan Taman"]
  const tipeTanaman = ["Semua", "Tanaman Buah", "Tanaman Pelindung", "Tanaman Indoor", "Tanaman Gantung", "Tanaman Hias", "Anggrek"]
  const tipePot = ["Semua", "Pot Plastik", "Pot Terakota", "Pot Keramik"]
  const tipePerlengkapan = ["Semua", "Media Tanam", "Aksesoris Taman"]

  return (
    <Wrapper className="w-full lg:w-full min-h-screen pb-70 bg-background-card">
      <TitlePage />
      <Wrapper>
        <header className="w-full pt-20 pb-6 flex items-center justify-center">
          <h1 className="hidden xl:block w-2/8 text-secondary-900 font-semibold">Pengaturan Filter</h1>
          <main className="flex-1 flex items-center justify-between gap-x-6">
            <InputForm className="w-full xl:w-4/8" Icon={Search} name="search" id="search" autoComplete="off" />
            <Funnel className="block xl:hidden" />
          </main>
        </header>

        <hr className="border border-slate-200" />

        <main className="w-full flex items-start justify-start mt-6">
          <section className="w-2/8 hidden xl:flex flex-col gap-y-4">
            <ProductFilter data={tipeProdukFilter} title="Tipe Produk"/>
            <ProductFilter data={tipeTanaman} title="Tanaman"/>
            <ProductFilter data={tipePot} title="Pot & Wadah"/>
            <ProductFilter data={tipePerlengkapan} title="Perlengkapan Taman"/>
          </section>

          {/* product container */}
          <section className="flex-1 flex-col items-start justify-center">
            <main className="w-full flex flex-wrap items-center justify-between gap-y-3">
              {Array.from({length: 20}).map((_, index) => (
                <NavLink to={`/produk/${index}`}>
                  <HomeProductCard price={0} title="Lorem Ipsum" key={index} />
                </NavLink>
              ))}
            </main>

            <main className="w-full flex items-center justify-center mt-20">
              <Pagination totalPage={5} />
            </main>
          </section>
        </main>

      </Wrapper>
    </Wrapper>
  )
}

export default LandingProductPage