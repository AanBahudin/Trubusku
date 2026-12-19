import type { KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import type { HeroSlideData } from "./types";
import { HeroSlide } from "./HeroSlide";
import { HeroControls } from "./HeroControls";
import { HeroDots } from "./HeroDots";
import { useCarousel } from "../../../../shared/hooks/useCarousel";
import { useAutoplay } from "../../../../shared/hooks/useAutoplay";
import { useSwipe } from "../../../../shared/hooks/useSwipe";

interface HeroCarouselProps {
  slides: HeroSlideData[];
  autoplayDelay?: number;
  className?: string;
}

export const HeroCarousel = ({
  slides,
  autoplayDelay = 2500,
  className,
}: HeroCarouselProps) => {
  const { index, goTo, next, prev } = useCarousel(slides.length);
  const swipe = useSwipe({ onSwipeLeft: next, onSwipeRight: prev });

  // Autoplay hanya berhenti saat user sedang drag
  useAutoplay({
    onTick: next,
    delay: autoplayDelay,
    paused: swipe.isDragging,
    resetKey: index,
  });

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Sorotan toko"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative h-[50vh] select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-white/70 lg:h-[80vh]",
        className
      )}
    >
      <div
        {...swipe.handlers}
        className="flex h-full touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          transform: `translate3d(calc(${-index * 100}% + ${swipe.offset}px), 0, 0)`,
          transition: swipe.isDragging ? "none" : "transform 700ms ease-in-out",
        }}
      >
        {slides.map((slide, i) => (
          <HeroSlide
            key={slide.id}
            slide={slide}
            position={i + 1}
            total={slides.length}
            isActive={i === index}
          />
        ))}
      </div>

      <HeroControls onPrev={prev} onNext={next} />
      <HeroDots count={slides.length} activeIndex={index} onSelect={goTo} />
    </div>
  );
};