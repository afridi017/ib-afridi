import { useEffect, useState, type RefObject } from "react";

/** Reports whether an element intersects the viewport. Used to pause off-screen work. */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = "100px"): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
