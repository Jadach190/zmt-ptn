import { ArrowUpRight, Check } from 'lucide-react'
import { classes } from '../data/content'
import { contactLink } from '../lib/contact'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Classes() {
  return (
    <section id="aulas" aria-labelledby="aulas-title" className="bg-ink py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="aulas-title"
            eyebrow="Aulas"
            title={
              <>
                Um tatame
                <br />
                para cada fase.
              </>
            }
          />
          <Reveal delay={0.1} className="max-w-md">
            <p className="text-base leading-relaxed text-mute sm:text-lg">
              Do primeiro contato com a arte suave à preparação para campeonatos. Escolha sua turma e fale com a equipe.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {classes.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-coal transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:border-gold/50">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="lazy"
                    decoding="async"
                    width={480}
                    height={360}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-coal via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1 font-display text-xs font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur">
                    0{i + 1} · {c.kicker}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-3xl font-bold uppercase text-bone">{c.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{c.description}</p>
                  <p className="mt-5 flex gap-3 border-t border-line pt-5 text-sm text-bone/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    {c.highlight}
                  </p>
                  <a
                    href={contactLink(c.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-7 font-display text-sm font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:text-bone"
                    aria-label={`Pedir informações sobre ${c.title}`}
                  >
                    Quero saber mais
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
