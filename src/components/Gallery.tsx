import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { site } from '../config/site'
import { gallery } from '../data/content'
import { InstagramIcon } from './ui/BrandIcons'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setIndex(null)
    lastTrigger.current?.focus()
  }, [])
  const step = useCallback(
    (dir: number) => setIndex((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length)),
    [],
  )

  useEffect(() => {
    if (index === null) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, step])

  const current = index !== null ? gallery[index] : null

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="bg-ink py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="galeria-title"
            eyebrow="Galeria"
            title={
              <>
                Suor, faixa
                <br />e conquista.
              </>
            }
          />
          <Reveal delay={0.1}>
            <Button href={site.instagram.url} external variant="ghost" icon={<InstagramIcon className="h-4 w-4" />}>
              Mais no Instagram
            </Button>
          </Reveal>
        </div>

        <ul className="mt-14 columns-2 gap-3 sm:gap-4 lg:columns-3">
          {gallery.map((item, i) => (
            <li key={item.src} className="mb-3 break-inside-avoid sm:mb-4">
              <Reveal delay={(i % 3) * 0.06} y={16}>
                <button
                  type="button"
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget
                    setIndex(i)
                  }}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-coal"
                  aria-label={`Ampliar foto: ${item.alt}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover transition-all duration-700 ease-out-soft group-hover:scale-[1.04] ${
                      item.span === 'tall' ? 'aspect-[3/4]' : item.span === 'wide' ? 'aspect-[3/2]' : 'aspect-square'
                    }`}
                  />
                  <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-ink/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="h-5 w-5 text-bone" aria-hidden />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Visualização da foto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Fechar"
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-line text-bone hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/60 text-bone hover:border-gold hover:text-gold sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <motion.figure
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={current.src} alt={current.alt} className="max-h-[80vh] w-auto rounded-xl object-contain" />
              <figcaption className="mt-4 text-center text-sm text-mute">
                {current.alt} · {(index ?? 0) + 1}/{gallery.length}
              </figcaption>
            </motion.figure>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/60 text-bone hover:border-gold hover:text-gold sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
