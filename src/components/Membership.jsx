import { Check, ArrowRight } from 'lucide-react'
import { benefits, img, pathways } from '../data/content'
import { useLang } from '../i18n'
import { Button, Label, Photo, PrototypeNote, TextLink } from './ui'

export default function Membership({ onJoin }) {
  const { t } = useLang()
  return (
    <section id="membership" className="bg-sage py-24 lg:py-36">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <Photo
              src={img('membership')}
              alt="Professionals attending a workshop presentation"
              className="aspect-[4/3] lg:sticky lg:top-28 lg:aspect-[4/5]"
              imgClass="object-[100%_50%]"
            />
          </div>

          <div className="lg:col-span-7">
            <Label>{t('membershipLabel')}</Label>
            <h2 className="text-[38px] leading-[1.04] font-semibold sm:text-[52px] lg:text-[60px]">
              {t('membershipTitle')}
            </h2>
            <p className="mt-7 max-w-[600px] text-[18px] leading-relaxed text-ink/75">
              Membership connects you with peers who face the same challenges, gives you access to
              knowledge you can use, and helps build a stronger profession for Greece.
            </p>

            <ul className="mt-12 grid border-t border-forest/20 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <li
                  key={b.title}
                  className={`flex gap-4 border-b border-forest/20 py-6 ${i % 2 === 0 ? 'sm:pr-8' : 'sm:border-l sm:pl-8'}`}
                >
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center bg-forest text-white">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-[18px] font-semibold tracking-tight">{b.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink/70">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button as="button" type="button" onClick={() => onJoin()}>
                {t('join')}
              </Button>
              <TextLink href="#contact">Talk to the team</TextLink>
            </div>
          </div>
        </div>

        <div className="mt-24 lg:mt-32">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="text-[28px] font-semibold sm:text-[34px]">Membership pathways</h3>
            <PrototypeNote>Proposed structure for discussion. Categories and fees to be confirmed.</PrototypeNote>
          </div>
          <div className="mt-8 grid gap-px bg-forest/20 p-px md:grid-cols-3">
            {pathways.map((p) => (
              <article
                key={p.title}
                className="group flex min-h-[260px] flex-col justify-between bg-paper p-8 transition-colors duration-500 hover:bg-white lg:p-10"
              >
                <div>
                  <h4 className="font-display text-[26px] font-semibold tracking-tight">{p.title}</h4>
                  <p className="mt-3 max-w-[320px] text-[16px] leading-relaxed text-stone">{p.who}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onJoin(p.title)}
                  className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-forest"
                >
                  Express interest
                  <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
