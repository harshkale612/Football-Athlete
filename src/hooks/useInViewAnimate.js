import { useEffect, useRef, useState } from 'react';

export default function useInViewAnimate(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setInView(true);
      setHasEntered(true);
      return undefined;
    }

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      setHasEntered(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          setHasEntered(true);
          if (options.once !== false) observer.disconnect();
        } else if (options.once === false) {
          setInView(false);
        }
      },
      { threshold: 0.25, ...options }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView, hasEntered };
}
