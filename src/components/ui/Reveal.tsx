import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react'

type Props = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/**
 * Entrada discreta ao rolar a página, com IntersectionObserver + transição CSS
 * (sem biblioteca de animação). Respeita “reduzir movimento” via CSS.
 */
export function Reveal({ children, delay = 0, y = 24, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -60px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const style = { '--reveal-y': `${y}px`, transitionDelay: `${delay}s` } as CSSProperties

  return (
    <div ref={ref} style={style} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}
