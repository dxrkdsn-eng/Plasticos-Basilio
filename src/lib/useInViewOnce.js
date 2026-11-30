import { useEffect, useRef, useState } from 'react'

// true de inicio si no hay IntersectionObserver o el usuario pide menos movimiento: así el contenido nunca queda oculto.
const noObserve = () =>
  typeof IntersectionObserver === 'undefined' ||
  (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

export default function useInViewOnce(threshold = 0.25) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(noObserve)
  useEffect(() => {
    if (seen || !ref.current) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [seen, threshold])
  return [ref, seen]
}
