import SearchInput from "@/shared/components/SearchInput"
import { Search } from "lucide-react"
import ProductFilterModal from "./ProductFilterModal"

const ProductsHeader = () => {
  return (
    <header className="w-full pt-20 pb-6 flex items-center justify-center">
      <h1 className="hidden xl:block w-2/8 text-secondary-900 font-semibold">Pengaturan Filter</h1>
      <main className="flex-1 flex items-center justify-between gap-x-6">
        <SearchInput className="w-full xl:w-4/8" Icon={Search} name="search" id="search" autoComplete="off" />
        <ProductFilterModal className="xl:hidden" />
      </main>
    </header>
  )
}

export default ProductsHeader