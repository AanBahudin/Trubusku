import { useCallback, useState } from "react";

const wrap = (value: number, total: number) => ((value % total) + total) % total;

export function useCarousel(total: number) {
  const [index, setIndex] = useState(0);

  const goTo = useCallback((target: number) => setIndex(wrap(target, total)), [total]);
  const next = useCallback(() => setIndex((i) => wrap(i + 1, total)), [total]);
  const prev = useCallback(() => setIndex((i) => wrap(i - 1, total)), [total]);

  return { index, goTo, next, prev };
}