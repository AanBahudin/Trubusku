import { cn } from "@/lib/utils";

interface HeroSlideContentProps {
  title: string;
  description: string;
  isActive: boolean;
}

export const HeroSlideContent = ({ title, description, isActive }: HeroSlideContentProps) => (
  <div
    className={cn(
      "absolute inset-x-0 bottom-16 px-6 text-white transition-all duration-700 ease-out lg:bottom-24 lg:px-20",
      isActive ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
    )}
  >
    <h2 className="text-3xl font-semibold lg:text-6xl">{title}</h2>
    <p className="mt-3 max-w-xl text-base text-white/90 lg:text-lg">{description}</p>
  </div>
);