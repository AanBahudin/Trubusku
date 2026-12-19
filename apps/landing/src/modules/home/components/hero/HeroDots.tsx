import { cn } from "@/lib/utils";

interface HeroDotsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

export const HeroDots = ({ count, activeIndex, onSelect }: HeroDotsProps) => (
  <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
    {Array.from({ length: count }, (_, i) => {
      const isActive = i === activeIndex;
      return (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Ke slide ${i + 1}`}
          aria-current={isActive}
          className={cn(
            "h-2.5 rounded-full bg-white transition-all duration-300",
            isActive ? "w-8" : "w-2.5 opacity-50 hover:opacity-80"
          )}
        />
      );
    })}
  </div>
);