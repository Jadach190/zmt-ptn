import { type ImgHTMLAttributes, useEffect, useRef, useState } from 'react'

/**
 * Imagem abaixo da dobra. No HTML pré-renderizado ela sai sem `src`; o `src`
 * só é definido quando a imagem chega a ~800px da tela (IntersectionObserver),
 * então fotos que o visitante não alcança nunca são baixadas.
 */
export function LazyImg({ src, alt, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setNear(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '800px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return <img ref={ref} {...rest} alt={alt} src={near ? src : undefined} decoding="async" />
}
