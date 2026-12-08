import { useState } from 'react'
import { MapPin, ArrowUpRight } from 'lucide-react'
import { eventTypes, events, img } from '../data/content'
import { useLang } from '../i18n'
import { PrototypeNote, SectionHead, TextLink } from './ui'

const tabLabels = {
  All: 'All events',
  Conference: 'Conferences',
  Workshop: 'Workshops',
  Webinar: 'Webinars',
  Networking: 'Networking',
  Forum: 'Forums',
}

function DateBlock({ day, month, large }) {
  return (
    <div
      className={`flex flex-col items-center justify-center bg-white text-ink ${large ? 'h-24 w-24' : 'h-[72px] w-[72px]'}`}
    >
      <span className={`font-display leading-none font-bold tracking-tight ${large ? 'text-[38px]' : 'text-[28px]'}`}>
        {day}
      </span>
      <span className="mt-1 text-[13px] font-semibold text-brand">{month}</span>
    </div>
  )
}

function Meta({ e }) {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-stone">
      <span className="inline-flex items-center gap-1.5">
        <MapPin size={15} className="text-brand" />
        {e.place}
      </span>
      <span>{e.format}</span>
    </p>
  )
}

function FeaturedEvent({ e }) {
  return (
    <a href="#activities" className="img-zoom group grid bg-white lg:grid-cols-12">
      <div className="relative overflow-hidden lg:col-span-7">
        <img src={img(e.image)} alt="" loading="lazy" className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto lg:min-h-[440px]" />
        <div className="absolute top-0 left-0">
          <DateBlock day={e.day} month={e.month} large />
        </div>
      </div>
      <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-12">
        <div>
          <span className="inline-block bg-sage px-3 py-1.5 text-[13px] font-semibold text-brand-deep">{e.type}</span>
          <h3 className="mt-6 text-[30px] leading-[1.1] font-semibold lg:text-[38px]">{e.title}</h3>
          <p className="mt-4 text-[17px] leading-relaxed text-stone">{e.text}</p>
        </div>
        <div className="mt-10 flex items-end justify-between gap-4 border-t border-ink/10 pt-6">
          <Meta e={e} />
          <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
            Details
            <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </a>
  )
}

function EventCard({ e }) {
  return (
    <a href="#activities" className="img-zoom group flex flex-col bg-white">
      <div className="relative overflow-hidden">
        <img src={img(e.image)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
        <div className="absolute top-0 left-0">
          <DateBlock day={e.day} month={e.month} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="text-[13px] font-semibold text-brand">{e.type}</span>
        <h3 className="mt-2 text-[20px] leading-[1.2] font-semibold tracking-tight transition-colors group-hover:text-brand">
          {e.title}
        </h3>
        <div className="mt-auto pt-6">
          <Meta e={e} />
        </div>
      </div>
    </a>
  )
}

export function EventsTeaser() {
  const { t } = useLang()
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="container-x">
        <SectionHead
          label={t('activitiesLabel')}
          title={t('activitiesTitle')}
          aside={
            <div className="lg:text-right">
              <TextLink href="#activities">Full events calendar</TextLink>
            </div>
          }
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <EventCard key={e.title} e={e} />
          ))}
        </div>
        <div className="mt-6">
          <PrototypeNote>Illustrative programme, not scheduled events.</PrototypeNote>
        </div>
      </div>
    </section>
  )
}

export default function Events() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? events : events.filter((e) => e.type === filter)
  const [featured, ...rest] = list

  return (
    <section className="bg-paper pt-12 pb-24 lg:pt-16 lg:pb-32">
      <div className="container-x">
        <div className="flex flex-col gap-4 border-b border-ink/10 sm:flex-row sm:items-center sm:justify-between">          <div className="no-scrollbar -mx-5 flex overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter events">
            {eventTypes.map((type, i) => (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={filter === type}
                onClick={() => setFilter(type)}
                className={`relative min-h-12 shrink-0 px-4 text-[15px] font-medium whitespace-nowrap transition-colors first:pl-0 ${
                  filter === type ? 'text-ink' : 'text-stone hover:text-ink'
                }`}
              >
                {tabLabels[type]}
                <span
                  className={`absolute right-4 -bottom-px h-0.5 bg-brand transition-transform duration-300 ${i === 0 ? 'left-0' : 'left-4'} ${
                    filter === type ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="hidden pb-3 sm:block">
            <PrototypeNote>Illustrative programme, not scheduled events.</PrototypeNote>
          </div>
        </div>

        <div className="mt-10 space-y-5">
          {featured && <FeaturedEvent key={featured.title} e={featured} />}
          {rest.length > 0 && (
            <div className={`grid gap-5 sm:grid-cols-2 ${rest.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
              {rest.map((e) => (
                <EventCard key={e.title} e={e} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 sm:hidden">
          <PrototypeNote>Illustrative programme, not scheduled events.</PrototypeNote>
        </div>
      </div>
    </section>
  )
}
