import { cn } from "@/lib/utils"
import { type LucideIcon } from "lucide-react"
import { useState, type InputHTMLAttributes } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { useDebouncedCallback } from "use-debounce"

interface InputFormPropsType extends InputHTMLAttributes<HTMLInputElement> {
  Icon?: LucideIcon,
  className?: string,
}

const InputForm = ({className, Icon, ...props} : InputFormPropsType) => {

  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const fullParams = new URLSearchParams(searchParams)
  const initialQuery = fullParams.get('query') ?? ""
  
  const [search, setSearch] = useState(initialQuery)

  const handleSearch = useDebouncedCallback((value: string) => {
    if (value) {
      fullParams.set('query', value)
      navigate(`?${fullParams.toString()}`)
    } else {
      fullParams.delete('page')
    }
  }, 600)

  return (
    <div className={cn('flex items-center justify-start border border-slate-200 rounded-xl pl-4 overflow-hidden gap-x-4 h-10 focus-within:border-primary-100 w-full focus-within:shadow-md duration-200 ease-in-out', className)}>
      {Icon &&(
        <Icon className="w-5 stroke-secondary-500" />
      )}
      <input 
        {...props}
        autoFocus
        type="text" placeholder="Cari produk " className="h-full flex-1 focus:outline-none placeholder:text-xs text-primary-900 text-sm" 
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          handleSearch(e.target.value.toString())
        }}
      />
    </div>
  )
}

export default InputForm