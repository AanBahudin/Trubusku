import { useRef, useState, type PointerEvent } from "react";

interface UseSwipeOptions {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  threshold?: number;
}

export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 50 }: UseSwipeOptions) {
  const startX = useRef<number | null>(null);
  const lastX = useRef(0);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return; // hanya klik kiri / sentuhan
    startX.current = e.clientX;
    lastX.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (startX.current === null) return;
    lastX.current = e.clientX;
    setOffset(e.clientX - startX.current);
  };

  const handlePointerEnd = () => {
    if (startX.current === null) return;

    const distance = lastX.current - startX.current;
    startX.current = null;
    setIsDragging(false);
    setOffset(0);

    if (distance <= -threshold) onSwipeLeft();
    else if (distance >= threshold) onSwipeRight();
  };

  return {
    offset,
    isDragging,
    handlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
    },
  };
}