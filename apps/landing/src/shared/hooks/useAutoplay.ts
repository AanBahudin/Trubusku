import { useEffect } from "react";

interface UseAutoplayOptions {
  onTick: () => void;
  delay: number;
  paused: boolean;
  // Timer di-restart setiap resetKey berubah (misal index slide),
  // jadi setelah user geser manual, hitungan 5 detik mulai dari awal.
  resetKey: unknown;
}

export function useAutoplay({ onTick, delay, paused, resetKey }: UseAutoplayOptions) {
  useEffect(() => {
    if (paused) return;

    const id = window.setInterval(onTick, delay);
    return () => window.clearInterval(id);
  }, [onTick, delay, paused, resetKey]);
}