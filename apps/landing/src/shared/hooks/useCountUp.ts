import { useEffect, useState } from 'react'

interface UseCountUpOptions {
  end: number
  start?: number
  duration?: number
  enabled: boolean
}

// Melambat di akhir, sehingga terasa lebih natural
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export const useCountUp = ({ end, start = 1, duration = 2000, enabled }: UseCountUpOptions) => {
  const [value, setValue] = useState(start)

  useEffect(() => {
    if (!enabled) return

    // Hormati pengaturan "kurangi gerakan" di perangkat user
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setValue(end)
      return
    }

    let frameId = 0
    let startTime: number | null = null

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp

      const progress = Math.min((timestamp - startTime) / duration, 1)
      setValue(Math.round(start + (end - start) * easeOutCubic(progress)))

      if (progress < 1) frameId = requestAnimationFrame(animate)
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [enabled, end, start, duration])

  return value
}