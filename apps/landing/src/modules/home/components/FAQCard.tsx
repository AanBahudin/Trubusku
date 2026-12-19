import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { faqList } from "@/utils/faqList"

type FAQCardProps = {
  className?: string
}

const FAQCard = ({ className }: FAQCardProps) => {
  const [activeId, setActiveId] = useState<number | null>(1)

  const toggle = (id: number) => {
    setActiveId((prev) => (prev === id ? null : id))
  }

  return (
    <ul className="flex flex-col gap-y-2">
      {faqList.map((item) => {
        const isOpen = activeId === item.id
        const panelId = `faq-panel-${item.id}`

        return (
          <li
            key={item.id}
            className={cn("w-full rounded-xl bg-background-card px-4 border border-slate-200", className)}
          >
            <h3 className="text-[14px] font-medium text-secondary-900">
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-md py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
              >
                <span>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 stroke-zinc-800 transition-transform duration-300 ease-in-out",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
            </h3>

            <div
              id={panelId}
              className={cn(
                "grid transition-[grid-template-rows,visibility] duration-300 ease-in-out",
                isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <p className="pb-3 text-[14px] leading-relaxed text-secondary-500">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsum minima voluptatum tempora magni ratione ut?
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default FAQCard