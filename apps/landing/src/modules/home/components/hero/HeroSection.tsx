import { HeroCarousel } from "./HeroCarousel";
import { heroSlides } from "./heroSlides";

interface HeroSectionProps {
  className?: string;
}

const HeroSectionNew = ({ className }: HeroSectionProps) => {
  return (
    <section className={className}>
      <HeroCarousel slides={heroSlides} />
    </section>
  );
};

export default HeroSectionNew;