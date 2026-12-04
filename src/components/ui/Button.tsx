import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'ghost' | 'dark'

const styles: Record<Variant, string> = {
  primary:
    'bg-gold text-ink hover:bg-bone shadow-[0_0_0_1px_rgba(217,169,63,0.4)]',
  ghost:
    'border border-bone/25 text-bone hover:border-gold hover:text-gold',
  dark: 'bg-ink text-bone hover:bg-graphite',
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  icon?: ReactNode
  external?: boolean
}

export function Button({ variant = 'primary', icon, external, className = '', children, ...rest }: Props) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a
      {...externalProps}
      {...rest}
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 font-display text-[0.95rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-out-soft active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
    </a>
  )
}
