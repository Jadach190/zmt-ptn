import { Quote } from 'lucide-react'
import { site } from '../config/site'
import { values } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const lineage = [
  { role: 'Mestre fundador', name: 'José Mário (Zé Mário)', note: 'Zé Mário Team, desde 1996' },
  { role: 'Liderança regional', name: 'Sensei Alves', note: 'Condução da ZMT na região' },
  { role: 'Professor responsável', name: 'Tarcísio Souza', note: 'CT ZMT PTN', href: site.professor.url },
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative bg-bone py-24 text-ink sm:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div>
            <SectionHeading
              tone="light"
              id="sobre-title"
              eyebrow="Nossa história"
              title={
                <>
                  Mais que treino.
                  <br />
                  <span className="text-[#9a7319]">Uma família.</span>
                </>
              }
              intro={
                <>
                  O CT ZMT PTN nasceu em {site.ctFounded} em {site.city}, como parte da família Zé Mário Team — equipe
                  que forma atletas e pessoas desde {site.teamSince}, com filiais em Gandu, Presidente Tancredo Neves,
                  Piraí do Norte e Ilhéus.
                </>
              }
            />
          </div>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
              Aqui, todos os dias, deixamos suor, esforço e dedicação. Mais do que técnicas, construímos disciplina,
              respeito e verdadeiras amizades — com aulas para crianças e adultos, do primeiro dia de faixa branca às
              cerimônias de graduação.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-10 flex flex-wrap gap-2.5" aria-label="Nossos valores">
              {values.map((v) => (
                <li
                  key={v}
                  className="rounded-full border border-ink/15 px-5 py-2 font-display text-sm font-semibold uppercase tracking-[0.2em]"
                >
                  {v}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <Reveal>
            <figure className="relative overflow-hidden rounded-[1.75rem] bg-ink p-8 text-bone sm:p-10">
              <Quote className="h-8 w-8 text-gold" aria-hidden />
              <blockquote className="mt-5 font-display text-2xl font-semibold leading-snug sm:text-[1.85rem]">
                “Nunca desistiu de formar não só atletas, mas grandes seres humanos.”
              </blockquote>
              <figcaption className="mt-6 text-sm text-mute">
                Sobre o professor Tarcísio, na celebração de 2 anos do CT — via{' '}
                <a
                  className="text-gold underline-offset-4 hover:underline"
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{site.instagram.handle}
                </a>
              </figcaption>
              <div aria-hidden className="belt-rule absolute inset-x-0 bottom-0 h-1" />
            </figure>
          </Reveal>

          <ol className="mt-8 divide-y divide-ink/10 border-y border-ink/10" aria-label="Linhagem da equipe">
            {lineage.map((p, i) => (
              <Reveal key={p.name} delay={0.08 * i}>
                <li className="flex items-baseline justify-between gap-4 py-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/50">{p.role}</p>
                    {p.href ? (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block font-display text-2xl font-bold uppercase transition-colors hover:text-gold-deep"
                      >
                        {p.name} ↗
                      </a>
                    ) : (
                      <p className="mt-1 font-display text-2xl font-bold uppercase">{p.name}</p>
                    )}
                  </div>
                  <p className="text-right text-sm text-ink/60">{p.note}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
