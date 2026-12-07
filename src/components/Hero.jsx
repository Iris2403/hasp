import { ArrowUpRight } from 'lucide-react'
import { focusAreas, img } from '../data/content'
import { useLang } from '../i18n'
import { Button } from './ui'

export default function Hero({ onJoin }) {
  const { t } = useLang()
  return (
    <section id="top" className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-deep text-white lg:min-h-[min(100svh,940px)]">
      <img
        src={img('hero')}
        alt="Wind turbines on rolling green hills under a soft sky"
        className="hero-settle absolute inset-0 -z-10 h-full w-full object-cover object-[60%_50%]"
        fetchpriority="high"
      />
      {/* Scrim: keeps type legible while letting the landscape breathe. */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,56,45,0.82)_0%,rgba(16,56,45,0.55)_42%,rgba(16,56,45,0.05)_75%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,56,45,0.55)_0%,rgba(16,56,45,0)_22%,rgba(16,56,45,0)_60%,rgba(16,56,45,0.7)_100%)]" />

      <div className="container-x flex flex-1 flex-col justify-end pt-36 pb-14 lg:pb-20">
        <div className="max-w-[880px]">
          <h1 className="text-[44px] leading-[1.02] font-semibold sm:text-[64px] lg:text-[84px]">
            {t('heroTitle')}
          </h1>
          <p className="mt-7 max-w-[560px] text-[18px] leading-relaxed text-white/85 sm:text-[20px]">
            {t('heroText')}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#community" variant="light">
              {t('discover')}
            </Button>
            <Button as="button" type="button" onClick={onJoin} variant="outlineLight">
              {t('join')}
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 bg-deep/30 backdrop-blur-[2px]">
        <div className="container-x grid grid-cols-2 lg:grid-cols-[auto_repeat(4,minmax(0,1fr))]">
          <p className="col-span-2 hidden items-center pr-10 text-[13px] font-semibold text-olive lg:col-span-1 lg:flex">
            {t('focus')}
          </p>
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
                className="shrink-0 text-olive transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
