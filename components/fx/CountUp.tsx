"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A figure that counts up from zero the first time it is on screen. The final
 * value is in the markup from the start (server render, no script, Reduce
 * Motion), so the number is never wrong, only late.
 */
export default function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLDataElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const run = (now: number) => {
          const t = Math.min(1, (now - start) / 1600);
          setShown(Math.round(value * (1 - Math.pow(1 - t, 4))));
          if (t < 1) frame = requestAnimationFrame(run);
        };
        setShown(0);
        frame = requestAnimationFrame(run);
      },
      { threshold: 0.6 }
    );
    io.observe(element);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <data ref={ref} value={value} className={className}>
      {shown}
    </data>
  );
}
