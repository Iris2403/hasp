import { ArrowUpRight } from 'lucide-react'
import { communityGroups, img } from '../data/content'
import { useLang } from '../i18n'
import { SectionHead, TextLink } from './ui'

function CommunityCard({ group, feature }) {
  return (
    <a
      href="#membership"
      className={`img-zoom group relative isolate flex min-h-[320px] flex-col justify-end overflow-hidden bg-brand-deep p-6 text-white sm:p-8 ${
        feature ? 'sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:min-h-[740px]' : 'lg:col-span-3 lg:min-h-[360px] lg:p-7'
      }`}
    >
      <img
        src={img(group.image)}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-transparent from-35% to-brand-deep/90 transition-opacity duration-500" />
      <div className="absolute inset-0 -z-10 bg-brand-deep/0 transition-colors duration-500 group-hover:bg-brand-deep/25" />
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className={`font-semibold ${feature ? 'text-[30px] lg:text-[40px]' : 'text-[22px]'}`}>
            {group.title}
          </h3>
          <p
            className={`mt-2 text-white/80 ${
              feature ? 'max-w-[420px] text-[17px]' : 'text-[14.5px] leading-snug'
            }`}
          >
            {group.text}
          </p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/40 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-brand-deep">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </a>
  )
}

export default function Community({ head = true }) {
  const { t } = useLang()
  return (
    <section className={`bg-white ${head ? 'py-24 lg:py-36' : 'pt-16 pb-24 lg:pt-24 lg:pb-32'}`}>
      <div className="container-x">
        {head && (
        <SectionHead label={t('communityLabel')} title={t('communityTitle')}>
          HASP brings together the full spectrum of people working on sustainability, from specialists
          and senior leaders to researchers and the organisations that employ them.
        </SectionHead>
        )}

        <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5 ${head ? 'mt-14 lg:mt-20' : ''}`}>
          {communityGroups.map((g) => (
            <CommunityCard key={g.title} group={g} feature={g.span === 'feature'} />
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-[640px] text-[17px] text-stone">
            Whether you lead a sustainability function or are just entering the field, there is a place
            for you in the community.
          </p>
          <TextLink href="#membership">Explore membership</TextLink>
        </div>
      </div>
    </section>
  )
}
