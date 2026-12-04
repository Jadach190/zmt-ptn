import { LazyImg } from './ui/LazyImg'
import { img } from '../lib/assets'
import { ArrowRight } from 'lucide-react'
import { contactChannelLabel, contactLink } from '../lib/contact'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'

export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-gold text-ink">
      <LazyImg
        src={img('graduacao-faixa.webp')}
        alt=""
        aria-hidden
        className="absolute inset-y-0 right-0 hidden h-full w-[42%] object-cover object-top mix-blend-multiply opacity-60 grayscale lg:block"
      />
      <div aria-hidden className="absolute inset-y-0 right-[42%] hidden w-40 bg-gradient-to-l from-transparent to-gold lg:block" />
      <div className="container-x relative py-20 sm:py-28">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.32em] text-ink/70">
            Sua primeira faixa começa aqui
          </p>
          <h2 id="cta-title" className="display mt-5 text-5xl sm:text-7xl">
            O passo mais difícil é entrar no tatame.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
            Criança ou adulto, iniciante ou graduado: chame a equipe pelo {contactChannelLabel} e descubra a turma ideal
            para você.
          </p>
          <div className="mt-10">
            <Button href={contactLink()} external variant="dark" icon={<ArrowRight className="h-4 w-4" />}>
              Falar com a equipe agora
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
