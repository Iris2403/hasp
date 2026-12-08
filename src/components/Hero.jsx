import { ArrowUpRight } from 'lucide-react'
import { focusAreas, img } from '../data/content'
import { useLang } from '../i18n'
import { Button } from './ui'
import { WaveLines } from './Brand'

export default function Hero({ onJoin }) {
  const { t } = useLang()
  return (
    <section className="relative isolate overflow-hidden bg-sage">
      <WaveLines className="-z-10" lines={30} opacity={0.6} />
      <div className="container-x grid gap-12 pt-32 pb-0 lg:grid-cols-12 lg:gap-10 lg:pt-40">
        <div className="flex flex-col justify-center pb-4 lg:col-span-6 lg:pb-24">
          <h1 className="text-[42px] leading-[1.03] font-semibold text-brand-deep sm:text-[58px] lg:text-[72px]">
            {t('heroTitle')}
          </h1>
          <p className="mt-7 max-w-[520px] text-[18px] leading-relaxed text-brand-deep/80 sm:text-[20px]">
            {t('heroText')}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#community">{t('discover')}</Button>
            <Button as="button" type="button" onClick={onJoin} variant="outline" className="bg-white/60">
              {t('join')}
            </Button>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <div className="overflow-hidden lg:h-full lg:min-h-[600px]">
            <img
              src={img('hero')}
              alt="Professionals discussing around a meeting table"
              className="hero-settle aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>

      <div className="relative bg-white">
        <div className="container-x grid grid-cols-2 lg:grid-cols-[auto_repeat(4,minmax(0,1fr))]">
          <p className="hidden items-center pr-10 text-[13px] font-semibold text-sage-ink lg:flex">{t('focus')}</p>
          {focusAreas.map((f, i) => (
            <a
              key={f.label}
              href={f.href}
              className={`group flex min-h-[76px] items-center justify-between gap-3 border-ink/10 py-4 text-[14px] font-medium text-ink/80 transition-colors hover:text-brand sm:text-[15px] lg:border-l lg:px-6 ${
                i % 2 === 1 ? 'border-l pl-4' : 'pr-4'
              } ${i > 1 ? 'border-t lg:border-t-0' : ''}`}
            >
              {f.label}
              <ArrowUpRight
                size={16}
                className="shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
