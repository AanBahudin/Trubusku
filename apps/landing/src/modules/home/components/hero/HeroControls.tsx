import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonBase =
  "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:h-12 lg:w-12";

interface HeroControlsProps {
  onPrev: () => void;
  onNext: () => void;
}

export const HeroControls = ({ onPrev, onNext }: HeroControlsProps) => (
  <>
    <button
      type="button"
      onClick={onPrev}
      aria-label="Slide sebelumnya"
      className={cn(buttonBase, "left-4 lg:left-8")}
    >
      <ChevronLeft className="h-6 w-6" />
    </button>
    <button
      type="button"
      onClick={onNext}
      aria-label="Slide berikutnya"
      className={cn(buttonBase, "right-4 lg:right-8")}
    >
      <ChevronRight className="h-6 w-6" />
    </button>
  </>
);