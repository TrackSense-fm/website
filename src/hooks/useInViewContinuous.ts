import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

export function useInViewContinuous(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // ✅ No disconnect — updates every time visibility changes
        setInView(entry.isIntersecting)
      },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref.current, location.pathname])

  return { ref, inView }
}