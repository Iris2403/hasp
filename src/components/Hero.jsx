import { ArrowUpRight } from 'lucide-react'
import { focusAreas, img } from '../data/content'
import { useLang } from '../i18n'
import { Button } from './ui'

export default function Hero({ onJoin }) {
  const { t } = useLang()
  return (
    <section className="relative isolate flex min-h-[680px] flex-col overflow-hidden bg-brand-deep text-white lg:min-h-[min(100svh,940px)]">
      <img
        src={img('hero-acropolis')}
        alt="The Acropolis of Athens at golden hour above green pine-covered slopes"
        className="hero-settle absolute inset-y-0 left-0 -z-10 h-full w-full max-w-none object-cover object-[65%_60%] lg:w-[128%] lg:object-[50%_55%]"
        fetchpriority="high"
      />
      {/* Scrims in the brand colour keep the type legible while the landscape breathes. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-deep/85 via-brand-deep/50 via-45% to-transparent to-80%" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-brand-deep/60 via-transparent via-25% to-brand-deep/70" />

      <div className="container-x flex flex-1 flex-col justify-end pt-44 pb-14 lg:pb-20">
        <div className="max-w-[880px]">
          <h1 className="text-[44px] leading-[1.02] font-semibold sm:text-[64px] lg:text-[84px]">{t('heroTitle')}</h1>
          <p className="mt-7 max-w-[560px] text-[18px] leading-relaxed text-white/85 sm:text-[20px]">{t('heroText')}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#community" variant="light">
              {t('discover')}
            </Button>
            <Button as="button" type="button" onClick={() => onJoin()} variant="outlineLight">
              {t('join')}
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 bg-brand-deep/35 backdrop-blur-[2px]">
        <div className="container-x grid grid-cols-2 lg:grid-cols-[auto_repeat(4,minmax(0,1fr))]">
          <p className="hidden items-center pr-10 text-[13px] font-semibold text-accent lg:flex">{t('focus')}</p>
          {focusAreas.map((f, i) => (
            <a
              key={f.label}
              href={f.href}
              className={`group flex min-h-[76px] items-center justify-between gap-3 border-white/20 py-4 text-[14px] font-medium text-white/85 transition-colors hover:text-white sm:text-[15px] lg:border-l lg:px-6 ${
                i % 2 === 1 ? 'border-l pl-4' : 'pr-4'
              } ${i > 1 ? 'border-t lg:border-t-0' : ''}`}
            >
              {f.label}
              <ArrowUpRight
                size={16}
                className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
