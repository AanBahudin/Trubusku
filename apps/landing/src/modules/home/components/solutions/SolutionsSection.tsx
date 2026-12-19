import { useState } from 'react'
import { Wrapper } from '@/shared/components'
import { solutionItems, solutionsContent } from '../../data/solutions'
import { SolutionsHeader } from './SolutionsHeader'
import { SolutionsTabList } from './SolutionsTabList'
import { SolutionsPreview } from './SolutionsPreview'

export const SolutionsSection = () => {
  // Item kedua aktif secara default, sesuai desain
  const [activeId, setActiveId] = useState(solutionItems[1].id)

  return (
    <section className='w-full py-20 lg:pt-28'>
      <Wrapper className='flex flex-col gap-12'>
        <SolutionsHeader
          badge={solutionsContent.badge}
          title={solutionsContent.title}
          description={solutionsContent.description}
        />

        <div className='grid grid-cols-1 gap-4 rounded-3xl bg-background-soft p-4 lg:grid-cols-[1fr_1.2fr] lg:gap-6 lg:p-6'>
          <SolutionsTabList
            items={solutionItems}
            activeId={activeId}
            onSelect={setActiveId}
          />

          <SolutionsPreview
            image={solutionsContent.image}
            imageAlt={solutionsContent.imageAlt}
            stat={solutionsContent.stat}
          />
        </div>
      </Wrapper>
    </section>
  )
}