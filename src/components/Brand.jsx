import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n'
import { LogoFull } from './ui'

const EASP_URL = 'https://www.europeanasp.eu'
const asset = (name) => `${import.meta.env.BASE_URL}images/${name}`

/** Opening band for every inner page: title on a light ground, then a wide photo. */
export function PageHeader({ label, title, children, image }) {
  const { t } = useLang()
  return (
    <section className="bg-paper pt-36 lg:pt-44">
      <div className="container-x grid gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
        <div className="lg:col-span-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-stone">
            <a href="#home" className="hover:text-brand">
              {t('home')}
            </a>
            <span className="mx-2">/</span>
            <span className="text-ink">{label}</span>
          </nav>
          <h1 className="max-w-[900px] text-[40px] leading-[1.04] font-semibold text-ink sm:text-[56px] lg:text-[68px]">
            {title}
          </h1>
        </div>
        {children && (
          <p className="text-[18px] leading-relaxed text-stone lg:col-span-4">{children}</p>
        )}
      </div>
      {image && (
        <div className="container-x">
          <div className="h-[220px] overflow-hidden sm:h-[300px] lg:h-[380px]">
            <img src={asset(`${image}.jpg`)} alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      )}
    </section>
  )
}

export function EaspLogo({ tone = 'color', className = 'h-12' }) {
  // Source image is 354x84 (ratio ~4.2:1). Height drives the size; width follows.
  return (
    <img
      width="354"
      height="84"
      src={asset(tone === 'white' ? 'easp-logo-white.png' : 'easp-logo.png')}
      alt="EASP, European Association of Sustainability Professionals"
      className={`block w-auto max-w-none shrink-0 object-contain object-left ${className}`}
    />
  )
}

/** Thin strip stating EASP membership, used on the home page. */
export function EaspStrip() {
  const { t } = useLang()
  return (
    <section className="border-y border-ink/10 bg-white">
      <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
          <EaspLogo className="h-9 sm:h-11 lg:h-12" />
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
      <div className="flex flex-col items-center justify-center gap-8 bg-paper px-8 py-12 lg:col-span-5 lg:p-14">
        <LogoFull className="h-28 sm:h-32" />
        <span className="h-px w-16 bg-ink/15" aria-hidden="true" />
        <EaspLogo className="h-11 sm:h-12 lg:h-14" />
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
