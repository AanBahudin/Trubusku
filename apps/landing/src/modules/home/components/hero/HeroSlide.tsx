import type { HeroSlideData } from "./types";
import { HeroSlideContent } from "./HeroSlideContent";

interface HeroSlideProps {
  slide: HeroSlideData;
  position: number;
  total: number;
  isActive: boolean;
}

export const HeroSlide = ({ slide, position, total, isActive }: HeroSlideProps) => (
  <div
    role="group"
    aria-roledescription="slide"
    aria-label={`${position} dari ${total}`}
    aria-hidden={!isActive}
    className="relative h-full w-full shrink-0"
  >
    <img
      src={slide.image}
      alt={slide.alt}
      draggable={false}
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
    <HeroSlideContent
      title={slide.title}
      description={slide.description}
      isActive={isActive}
    />
  </div>
);