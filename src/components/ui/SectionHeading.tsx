import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  id?: string
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', tone = 'dark', id }: Props) {
  const centered = align === 'center'
  const light = tone === 'light'
  return (
    <Reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p
        className={`eyebrow flex items-center gap-3 ${centered ? 'justify-center' : ''} ${light ? 'text-[#7a5a14]' : ''}`}
      >
        <span aria-hidden className={`h-px w-8 ${light ? 'bg-[#7a5a14]' : 'bg-gold'}`} />
        {eyebrow}
      </p>
      <h2 id={id} className={`display mt-5 text-[2.6rem] sm:text-6xl lg:text-7xl ${light ? 'text-ink' : 'text-bone'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${light ? 'text-ink/70' : 'text-mute'}`}>{intro}</p>
      )}
    </Reveal>
  )
}
