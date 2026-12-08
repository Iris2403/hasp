import { img, pillars } from '../data/content'
import { useLang } from '../i18n'
import { Label, Photo, TextLink } from './ui'

export function Intro({ teaser = false }) {
  const { t } = useLang()
  return (
    <section className="bg-paper py-24 lg:py-36">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label>{t('introLabel')}</Label>
            <h2 className="text-[38px] leading-[1.04] font-semibold sm:text-[52px] lg:text-[64px]">
              {t('introTitle')}
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6 text-[17px] leading-relaxed text-stone lg:col-span-5 lg:col-start-8">
            <p className="text-[20px] leading-[1.5] text-ink">
              The association connects people, organisations and expertise to advance sustainable
              development in Greece.
            </p>
            <p>
              We are an independent community for those who make sustainability work in practice: in
              boardrooms and on factory floors, in universities, consultancies, municipalities and
              start-ups. Together we share what works, raise professional standards and give the
              field a stronger, more confident voice.
            </p>
            <div>
              <TextLink href={teaser ? '#about' : '#partners'}>{teaser ? 'More about HASP' : 'Our European network'}</TextLink>
            </div>
          </div>
        </div>

        {!teaser && (
        <div className="mt-16 grid gap-5 lg:mt-24 lg:grid-cols-12 lg:gap-6">
          <figure className="lg:col-span-8">
            <Photo
              src={img('intro')}
              alt="Professionals in conversation around a table"
              className="img-zoom aspect-[16/10] lg:aspect-auto lg:h-[560px]"
            />
          </figure>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-[1fr_auto] lg:gap-6">
            <figure>
              <Photo
                src={img('intro-acropolis')}
                alt="The Parthenon on the Acropolis of Athens"
                className="img-zoom aspect-[4/3] sm:aspect-auto sm:h-full lg:h-[330px]"
              />
            </figure>
            <blockquote className="flex flex-col justify-between bg-brand p-8 text-white">
              <p className="font-display text-[22px] leading-[1.3] font-medium tracking-tight">
                A modern Greek institution for a profession that is shaping how we live, work and
                build.
              </p>
              <span className="mt-6 text-[13px] text-accent">Founding vision</span>
            </blockquote>
          </div>
        </div>
        )}
      </div>
    </section>
  )
}

export function Mission() {
  const { t } = useLang()
  return (
    <section className="relative overflow-hidden bg-brand-deep py-24 text-white lg:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Label tone="light">{t('missionLabel')}</Label>
            <h2 className="text-[34px] leading-[1.08] font-semibold sm:text-[44px] lg:text-[52px]">
              {t('missionTitle')}
            </h2>
          </div>
          <p className="self-end text-[17px] leading-relaxed text-white/70 lg:col-span-4 lg:col-start-9">
            Four commitments guide everything we do, from the events we host to the knowledge we
            publish and the partnerships we build.
          </p>
        </div>

        <div className="mt-16 grid border-t border-white/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <article
              key={p.key}
              className={`group relative flex min-h-[220px] flex-col justify-between gap-10 sm:min-h-[300px] border-b border-white/15 px-0 py-10 transition-colors duration-500 hover:bg-brand sm:px-8 lg:min-h-[360px] lg:border-b-0 ${
                i > 0 ? 'lg:border-l' : ''
              } ${i % 2 === 1 ? 'sm:border-l' : ''} ${i === 0 ? 'sm:pl-0 lg:pl-0 lg:hover:pl-8' : ''} transition-[padding,background-color]`}
            >
              <span className="font-display text-[15px] font-semibold text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-[32px] font-semibold lg:text-[36px]">{t(p.key)}</h3>
                <p className="mt-4 max-w-[300px] text-[16px] leading-relaxed text-white/70 transition-colors group-hover:text-white/90">
                  {p.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
