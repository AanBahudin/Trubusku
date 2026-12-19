import { ALL_VALUE, type FilterGroup } from '../data/productFilters'

type FilterCheckboxGroupProps = {
  group: FilterGroup
  selected: string[]
  onToggle: (value: string) => void
}

const FilterCheckboxGroup = ({ group, selected, onToggle }: FilterCheckboxGroupProps) => (
    <section>
        <h3 className='mb-3 text-base font-semibold text-secondary-900'>{group.title}</h3>

        <ul className='flex flex-col gap-2.5'>
            {group.options.map((option) => {
                const isChecked =
                option.value === ALL_VALUE ? selected.length === 0 : selected.includes(option.value)
                const id = `${group.key}-${option.value}`

                return (
                    <li key={option.value}>
                        <label htmlFor={id} className='flex cursor-pointer items-center gap-2.5'>
                        <input
                            id={id}
                            type='checkbox'
                            checked={isChecked}
                            onChange={() => onToggle(option.value)}
                            className='h-4 w-4 cursor-pointer accent-primary-700'
                        />
                        <span
                            className={`text-sm ${
                            isChecked ? 'font-semibold text-primary-700' : 'text-secondary-500'
                            }`}
                        >
                            {option.label}
                        </span>
                        </label>
                    </li>
                )
            })}
        </ul>
    </section>
)

export default FilterCheckboxGroup