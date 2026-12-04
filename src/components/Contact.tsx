import { ArrowUpRight, CalendarClock, CheckCircle2, MapPin, Phone, Send, User } from 'lucide-react'
import { type FormEvent, type ReactNode, useState } from 'react'
import { hasWhatsApp, site } from '../config/site'
import { whatsappLink } from '../lib/contact'
import { InstagramIcon, WhatsAppIcon } from './ui/BrandIcons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

type Channel = { icon: ReactNode; label: string; value: string; href: string; external?: boolean }

const channels: Channel[] = [
  ...(hasWhatsApp
    ? [{ icon: <WhatsAppIcon />, label: 'WhatsApp', value: 'Chamar agora', href: whatsappLink(), external: true }]
    : []),
  {
    icon: <InstagramIcon />,
    label: 'Instagram',
    value: `@${site.instagram.handle}`,
    href: site.instagram.url,
    external: true,
  },
  {
    icon: <User className="h-5 w-5" />,
    label: 'Professor responsável',
    value: `@${site.professor.handle}`,
    href: site.professor.url,
    external: true,
  },
  ...(site.phone
    ? [{ icon: <Phone className="h-5 w-5" />, label: 'Telefone', value: site.phone, href: `tel:${site.phone.replace(/\D/g, '')}` }]
    : []),
  {
    icon: <CalendarClock className="h-5 w-5" />,
    label: 'Horários das turmas',
    value: 'Ver destaque no Instagram',
    href: site.scheduleUrl,
    external: true,
  },
  {
    icon: <MapPin className="h-5 w-5" />,
    label: 'Localização',
    value: site.address || `${site.city} · ${site.state}`,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      site.address || `${site.city}, ${site.state}`,
    )}`,
    external: true,
  },
]

type Status = 'idle' | 'copied' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const text = [
      `Olá! Meu nome é ${data.get('nome')}.`,
      `Tenho interesse na turma: ${data.get('turma')}.`,
      String(data.get('mensagem') || '').trim(),
    ]
      .filter(Boolean)
      .join('\n')

    if (hasWhatsApp) {
      window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
      return
    }
    // Sem WhatsApp configurado: copia a mensagem (antes de perder o foco) e abre o Direct do Instagram
    let copied = false
    try {
      await navigator.clipboard.writeText(text)
      copied = true
    } catch {
      copied = false
    }
    window.open(site.instagram.direct, '_blank', 'noopener,noreferrer')
    setStatus(copied ? 'copied' : 'error')
  }

  return (
    <section id="contato" aria-labelledby="contato-title" className="border-t border-line bg-coal py-24 sm:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contato-title"
            eyebrow="Contato"
            title={
              <>
                Vamos
                <br />
                treinar?
              </>
            }
            intro="Tire dúvidas sobre turmas, horários e como começar. A equipe responde pelo Instagram."
          />

          <ul className="mt-10 divide-y divide-line border-y border-line">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05}>
                <li>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-4 py-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-gold transition-colors group-hover:border-gold">
                      {c.icon}
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-mute">{c.label}</span>
                      <span className="mt-0.5 block font-display text-xl font-semibold text-bone">{c.value}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-[1.75rem] border border-line bg-ink p-7 sm:p-10"
            aria-describedby="form-help"
          >
            <h3 className="font-display text-3xl font-bold uppercase text-bone">Envie sua mensagem</h3>
            <p id="form-help" className="mt-2 text-sm leading-relaxed text-mute">
              {hasWhatsApp
                ? 'Ao enviar, abrimos o WhatsApp com sua mensagem pronta.'
                : 'Ao enviar, sua mensagem é copiada e o Direct do @zmtptn abre em nova aba — é só colar e enviar.'}
            </p>

            <div className="mt-8 grid gap-5">
              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">Seu nome</span>
                <input
                  name="nome"
                  required
                  autoComplete="name"
                  minLength={2}
                  className="min-h-12 rounded-xl border border-line bg-coal px-4 text-bone outline-none transition-colors placeholder:text-mute/50 focus:border-gold"
                  placeholder="Como podemos te chamar?"
                />
              </label>

              <fieldset className="grid gap-2">
                <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-mute">Turma de interesse</legend>
                <div className="grid grid-cols-3 gap-2">
                  {['Kids', 'Adulto', 'Competição'].map((t, i) => (
                    <label key={t} className="cursor-pointer">
                      <input type="radio" name="turma" value={t} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="flex min-h-12 items-center justify-center rounded-xl border border-line font-display text-sm font-semibold uppercase tracking-[0.08em] text-bone/70 transition-all sm:text-base sm:tracking-[0.14em] peer-checked:border-gold peer-checked:bg-gold peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-gold">
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">Mensagem (opcional)</span>
                <textarea
                  name="mensagem"
                  rows={4}
                  className="resize-none rounded-xl border border-line bg-coal px-4 py-3 text-bone outline-none transition-colors placeholder:text-mute/50 focus:border-gold"
                  placeholder="Ex.: quero matricular meu filho de 8 anos."
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-gold font-display text-base font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-bone"
            >
              {hasWhatsApp ? <WhatsAppIcon /> : <Send className="h-4 w-4" />}
              {hasWhatsApp ? 'Enviar pelo WhatsApp' : 'Enviar pelo Instagram'}
            </button>

            <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
              {status === 'copied' && (
                <span className="flex items-center gap-2 text-gold">
                  <CheckCircle2 className="h-4 w-4" /> Mensagem copiada! Cole no Direct que abriu.
                </span>
              )}
              {status === 'error' && (
                <span className="text-mute">
                  Não foi possível copiar a mensagem automaticamente — escreva no Direct.{' '}
                  <a href={site.instagram.direct} target="_blank" rel="noopener noreferrer" className="text-gold underline">
                    Abrir o Direct
                  </a>
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
