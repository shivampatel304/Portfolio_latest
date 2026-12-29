import { useEffect, useRef, useState } from "react";

export const reducedMotion = () =>
  Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

// True once the element has scrolled into view. Without browser support, true from the start.
export function useSeen(amount = 0.4) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(() => !("IntersectionObserver" in window) || reducedMotion());
  useEffect(() => {
    if (seen || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: amount }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen, amount]);
  return [ref, seen];
}
