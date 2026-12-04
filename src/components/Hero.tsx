import { img } from '../lib/assets'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarClock, MapPin } from 'lucide-react'
import { site } from '../config/site'
import { facts } from '../data/content'
import { contactLink } from '../lib/contact'
import { Button } from './ui/Button'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="grain relative overflow-hidden bg-ink pt-[4.5rem]">
      {/* brilho dourado discreto */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="container-x relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-16 xl:py-20">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow flex items-center gap-2"
          >
            <MapPin className="h-4 w-4" aria-hidden />
            {site.city} · {site.state}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="display mt-6 text-[3.3rem] text-bone sm:text-[5rem] lg:text-[5.2rem] xl:text-[6.1rem]"
          >
            Forjando
            <br />
            guerreiros <span className="italic text-gold">dentro</span>
            <br />e fora do tatame.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
          >
            Aulas de <strong className="font-semibold text-bone">Jiu-Jitsu para crianças e adultos</strong> no CT ZMT
            PTN, filial da <strong className="font-semibold text-bone">Zé Mário Team</strong> — tradição desde 1996.
            Disciplina, respeito e superação em cada treino.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button href={contactLink()} external icon={<ArrowRight className="h-4 w-4" />}>
              Quero começar a treinar
            </Button>
            <Button href={site.scheduleUrl} external variant="ghost" icon={<CalendarClock className="h-4 w-4" />}>
              Ver horários
            </Button>
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line">
            <img
              src={img('atleta-faixa-branca.jpg')}
              alt="Atleta faixa branca da ZMT, de kimono preto, concentrado no tatame antes da luta"
              width={480}
              height={640}
              fetchPriority="high"
              className="h-full w-full object-cover grayscale-[35%] contrast-[1.05]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <p className="font-display text-3xl font-bold uppercase leading-none text-bone sm:text-4xl">
                {site.tagline}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">{site.motto}</p>
            </figcaption>
          </div>
          <div aria-hidden className="belt-rule absolute -bottom-3 left-8 right-8 h-1.5 rounded-full" />
        </motion.figure>
      </div>

      {/* faixa de fatos reais */}
      <div className="relative border-y border-line bg-coal/60">
        <dl className="container-x grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
          {facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.08, ease }}
              className={`flex flex-col gap-1 py-6 lg:px-8 lg:first:pl-0 ${i % 2 === 1 ? 'pl-5 border-l border-line lg:border-l-0' : ''} ${i < 2 ? 'border-b border-line lg:border-b-0' : ''}`}
            >
              <dt className="order-2 text-xs font-medium uppercase tracking-[0.16em] text-mute">{f.label}</dt>
              <dd className="order-1 font-display text-4xl font-bold text-bone sm:text-5xl">{f.value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
