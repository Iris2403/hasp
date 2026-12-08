import { useMemo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n'

const EASP_URL = 'https://www.europeanasp.eu'
const asset = (name) => `${import.meta.env.BASE_URL}images/${name}`

/**
 * Fine white line ribbons on a pastel field, the visual motif shared with the
 * Aegean Experts banners. Drawn in code so it scales to any band.
 */
export function WaveLines({ className = '', lines = 26, seed = 0, opacity = 0.85 }) {
  const paths = useMemo(() => {
    const out = []
    const W = 1440
    for (let i = 0; i < lines; i++) {
      const t = i / (lines - 1)
      const amp = 70 + 90 * Math.sin(Math.PI * t)
      const phase = seed + t * 2.4
      const base = 250 + (t - 0.5) * 60
      let d = ''
      for (let s = 0; s <= 90; s++) {
        const x = (s / 90) * W
        const u = x / W
        const y =
          base +
          amp * Math.sin(u * Math.PI * 2.1 + phase) * Math.sin(u * Math.PI) +
          38 * Math.cos(u * Math.PI * 4 + phase * 0.6)
        d += `${s ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
      }
      out.push(d)
    }
    return out
  }, [lines, seed])

  return (
    <svg
      viewBox="0 0 1440 500"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#fff" strokeWidth="1" opacity={opacity} />
      ))}
    </svg>
  )
}

/** Pastel banner that opens every inner page. */
export function PageHeader({ label, title, children, seed = 1 }) {
  const { t } = useLang()
  return (
    <section className="relative isolate overflow-hidden bg-sage pt-36 pb-16 lg:pt-44 lg:pb-24">
      <WaveLines seed={seed} className="-z-10" />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="mb-8 text-[14px] text-brand-deep/70">
          <a href="#home" className="hover:text-brand">
            {t('home')}
          </a>
          <span className="mx-2">/</span>
          <span className="text-brand-deep">{label}</span>
        </nav>
        <h1 className="max-w-[900px] text-[40px] leading-[1.04] font-semibold text-brand-deep sm:text-[56px] lg:text-[68px]">
          {title}
        </h1>
        {children && (
          <p className="mt-6 max-w-[640px] text-[18px] leading-relaxed text-brand-deep/75">{children}</p>
        )}
      </div>
    </section>
  )
}

export function EaspLogo({ tone = 'color', className = 'h-12 w-auto' }) {
  return (
    <img
      src={asset(tone === 'white' ? 'easp-logo-white.png' : 'easp-logo.png')}
      alt="EASP, European Association of Sustainability Professionals"
      className={className}
    />
  )
}

/** Thin strip stating EASP membership, used on the home page. */
export function EaspStrip() {
  const { t } = useLang()
  return (
    <section className="border-y border-ink/10 bg-white">
      <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <EaspLogo className="h-10 w-auto shrink-0 sm:h-12" />
          <span className="hidden h-12 w-px bg-ink/15 sm:block" />
          <p className="max-w-[460px] text-[16px] leading-snug font-medium text-ink">{t('easpMember')}</p>
        </div>
        <a
          href="#partners"
          className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand"
        >
          About our European network
          <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </section>
  )
}

/** Feature block on the Partners and About pages. */
export function EaspFeature() {
  const { t } = useLang()
  return (
    <div className="grid border border-ink/10 bg-white lg:grid-cols-12">
      <div className="flex items-center justify-center bg-paper p-12 lg:col-span-5 lg:p-16">
        <EaspLogo className="h-auto w-full max-w-[300px]" />
      </div>
      <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-14">
        <p className="text-[14px] font-semibold text-brand">European network</p>
        <h2 className="mt-3 text-[30px] leading-[1.1] font-semibold sm:text-[38px]">{t('easpMember')}.</h2>
        <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-stone">
          Through EASP, HASP is part of a European network of national associations of sustainability
          professionals, sharing knowledge, standards and practice across borders and bringing a European
          perspective to our members in Greece.
        </p>
        <a
          href={EASP_URL}
          target="_blank"
          rel="noreferrer"
          className="group mt-8 inline-flex items-center gap-1.5 self-start text-[15px] font-semibold text-brand"
        >
          Visit europeanasp.eu
          <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  )
}
