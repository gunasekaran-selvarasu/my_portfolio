'use client';

import { useEffect, useState } from 'react';

const DURATION_MS = 1600;

/** Counts up to a number once, when the page opens. */
export default function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const progress = Math.min((now - start) / DURATION_MS, 1);
      setValue(Math.round(to * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to]);

  return <>{value}{suffix}</>;
}
