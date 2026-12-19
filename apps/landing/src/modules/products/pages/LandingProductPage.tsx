import HomeProductCard from "@/modules/home/components/HomeProductCard"
import { Pagination, TitlePage, Wrapper } from "@/shared/components"
import { NavLink } from "react-router"
import ProductsHeader from "../components/ProductsHeader"
import ProductFilterSidebar from "../components/ProductFilterSidebar"

const LandingProductPage = () => {
  return (
    <Wrapper className="w-full lg:w-full min-h-screen pb-20 bg-background-card">
      <TitlePage />
      <Wrapper>
        <ProductsHeader />

        <hr className="border border-slate-200" />

        <main className="w-full flex items-start justify-start mt-6">
          <ProductFilterSidebar />

          {/* product container */}
          <section className="flex-1 min-w-0 flex flex-col">
            <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-1">
              {Array.from({ length: 20 }).map((_, index) => (
                <NavLink key={index} to={`/produk/${index}`} className="block">
                  <HomeProductCard price={0} title="Lorem Ipsum" />
                </NavLink>
              ))}
            </div>

            <main className="w-full flex items-center justify-center mt-20">
              <Pagination totalPage={10} />
            </main>
          </section>
        </main>

      </Wrapper>
    </Wrapper>
  )
}

export default LandingProductPage