import { useEffect } from 'react'

export function useScrollReveal(ref, className = 'ms-visible', threshold = 0.1) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(className)
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, className, threshold])
}

export function useFeaturesReveal(ref) {
  useScrollReveal(ref, 'bfc-visible', 0.08)
}
