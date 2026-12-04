import { ArrowUp } from 'lucide-react'
import { hasWhatsApp, site } from '../config/site'
import { navLinks } from '../data/content'
import { whatsappLink } from '../lib/contact'
import { InstagramIcon, WhatsAppIcon } from './ui/BrandIcons'
import { Logo } from './ui/Logo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-ink">
      <div aria-hidden className="belt-rule h-1" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute">
            CT ZMT PTN — Jiu-Jitsu kids e adulto em {site.city} ({site.state}). Filial da {site.team}, formando campeões
            e caráter desde {site.teamSince}.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do CT ZMT PTN"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-bone transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon />
            </a>
            {hasWhatsApp && (
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp do CT ZMT PTN"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-bone transition-colors hover:border-gold hover:text-gold"
              >
                <WhatsAppIcon />
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Navegação</p>
          <ul className="mt-5 grid gap-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-bone/75 transition-colors hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Contato</p>
          <ul className="mt-5 grid gap-3 text-sm text-bone/75">
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                Instagram: @{site.instagram.handle}
              </a>
            </li>
            <li>
              <a href={site.professor.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                Prof. {site.professor.name}: @{site.professor.handle}
              </a>
            </li>
            <li>
              <a href={site.teamUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                Equipe: @zemario_team
              </a>
            </li>
            <li>
              {site.city} · {site.state}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-mute sm:flex-row">
          <p>
            © {year} {site.fullName} · {site.team}. Todos os direitos reservados.
          </p>
          <a href="#inicio" className="inline-flex items-center gap-2 uppercase tracking-[0.2em] hover:text-gold">
            Voltar ao topo <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
