import { cn } from '@/lib/utils'
import type { ProductColor } from '@/modules/productDetail/types/types'

type ProductColorPickerProps = {
  colors: ProductColor[]
  selectedIndex: number
  onSelect: (index: number) => void
}

export const ProductColorPicker = ({ colors, selectedIndex, onSelect }: ProductColorPickerProps) => (
  <div className='flex flex-col gap-2'>
    <p className='text-sm font-semibold text-text-heading'>{colors.length} Colors Available</p>

    <div className='flex items-center gap-3'>
      <ul className='flex items-center gap-2'>
        {colors.map((color, index) => {
          const isSelected = index === selectedIndex

          return (
            <li key={color.name}>
              <button
                type='button'
                onClick={() => onSelect(index)}
                aria-label={color.name}
                aria-pressed={isSelected}
                style={{ backgroundColor: color.hex }}
                className={cn(
                  'h-6 w-6 rounded-full border border-slate-200 transition-shadow',
                  isSelected && 'ring-2 ring-primary-700 ring-offset-2'
                )}
              />
            </li>
          )
        })}
      </ul>

      <span className='text-sm text-text-muted'>{colors[selectedIndex]?.name}</span>
    </div>
  </div>
)