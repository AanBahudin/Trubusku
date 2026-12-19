import { useCountUp } from '@/shared/hooks/useCountUp'
import { useInView } from '@/shared/hooks/useInView'

interface AnimatedCounterProps {
  end: number
  suffix?: string
  duration?: number
  className?: string
}

const AnimatedCounter = ({ end, suffix = '', duration, className }: AnimatedCounterProps) => {
  const { ref, isInView } = useInView<HTMLParagraphElement>()
  const value = useCountUp({ end, duration, enabled: isInView })

  return (
    <p ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {value}
      {suffix}
    </p>
  )
}

export default AnimatedCounter