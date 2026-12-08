import { ArrowRight } from 'lucide-react'
import { img, news, partnerGroups } from '../data/content'
import { useLang } from '../i18n'
import { PrototypeNote, SectionHead, TextLink } from './ui'
import { EaspFeature } from './Brand'

function Meta({ tag, date, tone = 'dark' }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-[13px]">
      <span className={`px-2.5 py-1 font-semibold ${tone === 'dark' ? 'bg-sage text-brand-deep' : 'bg-white text-brand-deep'}`}>{tag}</span>
      <time className="text-stone">{date}</time>
    </div>
  )
}

export function News({ teaser = false }) {
  const { t } = useLang()
  const f = news.featured
  return (
    <section className={`bg-paper ${teaser ? 'py-24 lg:py-32' : 'pt-12 pb-24 lg:pt-20 lg:pb-32'}`}>
      <div className="container-x">
        {teaser && (
        <SectionHead
          label={t('newsLabel')}
          title={t('newsTitle')}
          aside={
            <div className="lg:text-right">
              <TextLink href="#news">All news and insights</TextLink>
            </div>
          }
        />
        )}

        <div className={`grid gap-12 lg:grid-cols-12 lg:gap-12 ${teaser ? 'mt-14 lg:mt-20' : ''}`}>
          <a href="#news" className="img-zoom group lg:col-span-7">
            <div className="overflow-hidden">
              <img src={img(f.image)} alt="A Greek island harbour with colourful houses by the sea" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
            <div className="mt-8">
              <Meta tag={f.tag} date={f.date} />
              <h3 className="mt-5 text-[30px] leading-[1.1] font-semibold transition-colors group-hover:text-brand lg:text-[40px]">
                {f.title}
              </h3>
              <p className="mt-4 max-w-[620px] text-[17px] leading-relaxed text-stone">{f.text}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-brand">
                {t('readMore')}
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </a>

          <div className="flex flex-col lg:col-span-5">
            {news.items.map((n, i) => (
              <a
                key={n.title}
                href="#news"
                className={`img-zoom group grid grid-cols-[minmax(0,1fr)_112px] gap-5 border-ink/10 py-7 sm:grid-cols-[minmax(0,1fr)_160px] ${
                  i === 0 ? 'border-y lg:pt-0 lg:border-t-0' : 'border-b'
                }`}
              >
                <div className="flex flex-col">
                  <Meta tag={n.tag} date={n.date} />
                  <h3 className="mt-4 text-[19px] leading-[1.25] font-semibold tracking-tight transition-colors group-hover:text-brand sm:text-[21px]">
                    {n.title}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-semibold text-brand">
                    {t('readMore')}
                    <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
                <div className="overflow-hidden">
                  <img src={img(n.image)} alt="" loading="lazy" className="aspect-square h-full w-full object-cover" />
                </div>
              </a>
            ))}
          </div>
        </div>
        {!teaser && (
          <div className="mt-20">
            <h2 className="border-b border-ink/10 pb-4 text-[24px] font-semibold">More news</h2>
            <ul>
              {news.archive.map((n) => (
                <li key={n.title} className="border-b border-ink/10">
                  <a href="#news" className="group grid gap-3 py-6 sm:grid-cols-[200px_minmax(0,1fr)_auto] sm:items-center sm:gap-8">
                    <Meta tag={n.tag} date={n.date} />
                    <span className="text-[19px] font-semibold tracking-tight transition-colors group-hover:text-brand">{n.title}</span>
                    <ArrowRight size={18} className="hidden text-brand transition-transform group-hover:translate-x-1 sm:block" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

/** Neutral, deliberately abstract logo placeholders: no real organisations implied. */
function LogoPlaceholder({ seed }) {
  const shapes = [
    <circle key="c" cx="14" cy="14" r="9" />,
    <rect key="r" x="5" y="5" width="18" height="18" />,
    <path key="t" d="M14 4l10 19H4z" />,
    <path key="h" d="M4 14a10 10 0 0 1 20 0z" />,
  ]
  return (
    <div className="group flex h-24 items-center justify-center gap-3 bg-white px-6 transition-colors duration-300 hover:bg-paper">
      <svg viewBox="0 0 28 28" className="h-7 w-7 fill-ink/25 transition-colors group-hover:fill-brand/60" aria-hidden="true">
        {shapes[seed % shapes.length]}
      </svg>
      <span className="flex flex-col gap-1.5">
        <span className="h-2 rounded-full bg-ink/15" style={{ width: 64 + ((seed * 17) % 36) }} />
        <span className="h-2 rounded-full bg-ink/10" style={{ width: 40 + ((seed * 11) % 30) }} />
      </span>
    </div>
  )
}

export function Partners() {
  // Rendered as its own page, under a PageHeader.
  const { t } = useLang()
  return (
    <section className="bg-white pt-12 pb-24 lg:pt-20 lg:pb-32">
      <div className="container-x">
        <EaspFeature />

        <div className="mt-24 lg:mt-32" />
        <SectionHead label={t('partnersLabel')} title={t('partnersTitle')}>
          We seek collaboration with universities, businesses, public bodies and civil society
          organisations that share our commitment to a sustainable Greece.
        </SectionHead>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {partnerGroups.map((g, gi) => (
            <div key={g.title}>
              <div className="border-b border-ink/10 pb-4">
                <h3 className="text-[19px] font-semibold tracking-tight">{g.title}</h3>
                <p className="mt-1 text-[14px] text-stone">{g.text}</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-px bg-ink/10 p-px">
                {Array.from({ length: g.count }, (_, i) => (
                  <LogoPlaceholder key={i} seed={gi * 4 + i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <PrototypeNote>Placeholder logos for future collaborations. No other partnerships are implied.</PrototypeNote>
          <TextLink href="#contact">Become a partner</TextLink>
        </div>
      </div>
    </section>
  )
}
