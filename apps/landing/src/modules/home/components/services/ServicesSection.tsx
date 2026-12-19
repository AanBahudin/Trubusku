import { Wrapper } from '@/shared/components'
import { serviceItems, servicesContent } from '../../data/services'
import { useServicesSlider } from '../../hooks/useServicesSlider'
import { ServicesHeader } from './ServicesHeader'
import { ServicesCarousel } from './ServicesCarousel'
import { ServicesActions } from './ServicesActions'

export const ServicesSection = () => {
  const slider = useServicesSlider(serviceItems.length)

  return (
    <section className='w-full bg-background py-20 lg:py-28'>
      <Wrapper className='flex flex-col gap-12'>
        <ServicesHeader
          badge={servicesContent.badge}
          titleLead={servicesContent.titleLead}
          titleMuted={servicesContent.titleMuted}
          onPrev={slider.prev}
          onNext={slider.next}
        />

        <ServicesCarousel items={serviceItems} slider={slider} />

        <ServicesActions cta={servicesContent.cta} />
      </Wrapper>
    </section>
  )
}