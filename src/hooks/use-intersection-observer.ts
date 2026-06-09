import { useEffect, useRef, useState } from 'react';

interface Options {
  rootMargin?: string;
  threshold?: number;
  triggerOnce?: boolean;
}

interface UseIntersectionObserverReturn<T extends Element> {
  isVisible: boolean;
  ref: React.RefObject<T | null>;
}

export function useIntersectionObserver<T extends Element>({
  rootMargin = '0px',
  threshold = 0.1,
  triggerOnce = true,
}: Options = {}): UseIntersectionObserverReturn<T> {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) { return; }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) { observer.unobserve(el); }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold, triggerOnce]);

  return { isVisible, ref };
}
