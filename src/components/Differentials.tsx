import { differentials } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Differentials() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-title"
      className="grain relative overflow-hidden border-t border-line bg-coal py-24 sm:py-32"
    >
      <div className="container-x relative">
        <SectionHeading
          id="diferenciais-title"
          align="center"
          eyebrow="Por que a ZMT"
          title={
            <>
              Uma vez ZMT,
              <br />
              <span className="text-gold">pra sempre ZMT.</span>
            </>
          }
          intro="O que faz alunos e famílias confiarem no trabalho do CT ZMT PTN."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="bg-coal">
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <div className="group relative h-full p-8 transition-colors duration-500 hover:bg-graphite sm:p-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-ink">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-7 font-display text-2xl font-bold uppercase text-bone">{title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{text}</p>
                  <span
                    aria-hidden
                    className="absolute right-8 top-8 font-display text-sm font-semibold text-bone/20 sm:right-10 sm:top-10"
                  >
                    0{i + 1}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
