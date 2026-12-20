import {
  // HeroSection, 
  // AboutSection, 
  // ServicesSection,
  // ServicesTypeSection,
  HomeCTA,} from "@/modules/home/components"
import HeroSectionNew from "../components/hero/HeroSection"
import { SolutionsSection } from "../components/solutions/SolutionsSection"
import { FeaturesSection } from "../components/features/FeaturesSection"
import { ServicesSection } from "../components/services/ServicesSection"
import { CorporateSection } from "../components/corporate/CorporateSection"
import { ProjectsShowcaseSection } from "../components/projects/ProjectsShowcaseSection"
import { ProductShowcaseSection } from "../components/showcase/ProductShowcaseSection"
import { TestimonialsSection } from "../components/testimonials/TestimonialsSection"
import { HomeFaqSection } from "../components/faq/HomeFaqSection"
import { GallerySection } from "../components/gallery/GallerySection"
import { CollectionSection } from "../components/collection/CollectionSection"
import { ContactSection } from "../components/contact/ContactSection"
import { AboutSection } from "../components/about/AboutSection"
import { ClientsSection } from "../components/clients/ClientsSection"

const Homepage = () => {
  return (
    <section className="w-full relative min-h-[900vh]">
      <HeroSectionNew />
      <AboutSection />
      <FeaturesSection />
      <CollectionSection />
      <CorporateSection />
      <ClientsSection />
      <ProjectsShowcaseSection />
      <SolutionsSection />
      <ServicesSection />
      <ProductShowcaseSection />
      <HomeCTA />
      <GallerySection />
      <TestimonialsSection />
      <HomeFaqSection />
      <ContactSection />
    </section>
  )
}

export default Homepage