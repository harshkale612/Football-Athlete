import { useEffect, useRef, useState } from 'react';

export default function useCountUp(target, { duration = 1.4, start = 0, shouldStart = true } = {}) {
  const [value, setValue] = useState(start);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!shouldStart) return undefined;
    const from = start;
    const to = target;
    const started = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - started) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from + (to - from) * eased);
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
    return () => frameRef.current && cancelAnimationFrame(frameRef.current);
  }, [duration, start, target, shouldStart]);

  return Math.round(value);
}
