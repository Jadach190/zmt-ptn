import { img } from '../../lib/assets'
import { site } from '../../config/site'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#inicio" className="group flex items-center gap-3" aria-label={`${site.fullName} — voltar ao início`}>
      <img
        src={img('logo.webp')}
        alt=""
        width={44}
        height={44}
        className="h-11 w-11 rounded-full ring-1 ring-gold/50 transition-transform duration-500 group-hover:rotate-[-8deg]"
      />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl font-bold uppercase tracking-[0.08em] text-bone">
            ZMT <span className="text-gold">PTN</span>
          </span>
          <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-mute">
            Jiu-Jitsu
          </span>
        </span>
      )}
    </a>
  )
}
