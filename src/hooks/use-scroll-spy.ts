import { useEffect, useState } from 'react';

interface Options {
  ids: readonly string[];
  offset?: number;
}

export function useScrollSpy({ ids, offset = 80 }: Options): string {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: `-${offset}px 0px -50% 0px` }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) { observer.observe(el); }
    });

    return () => observer.disconnect();
  }, [ids, offset]);

  return activeId;
}
