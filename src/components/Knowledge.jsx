import { useState } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { articles, img, topics } from '../data/content'
import { useLang } from '../i18n'
import { SectionHead, TextLink } from './ui'

function Tag({ children }) {
  return <span className="text-[13px] font-semibold text-brand">{children}</span>
}

function FeatureArticle({ a }) {
  return (
    <a href="#knowledge" className="img-zoom group grid gap-8 md:grid-cols-2 md:gap-10">
      <div className="overflow-hidden">
        <img src={img(a.image)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover md:aspect-[5/6] lg:aspect-[4/3.6]" />
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-3">
          <Tag>{a.topic}</Tag>
          <span className="h-3 w-px bg-ink/20" />
          <span className="text-[13px] text-stone">{a.kind}</span>
        </div>
        <h3 className="mt-4 text-[30px] leading-[1.1] font-semibold transition-colors group-hover:text-brand lg:text-[36px]">
          {a.title}
        </h3>
        <p className="mt-4 text-[17px] leading-relaxed text-stone">{a.text}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-brand">
          Read the article
          <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  )
}

function ArticleCard({ a }) {
  return (
    <a href="#knowledge" className="img-zoom group flex flex-col">
      <div className="overflow-hidden">
        <img src={img(a.image)} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <Tag>{a.topic}</Tag>
        <span className="text-[13px] whitespace-nowrap text-stone">{a.read}</span>
      </div>
      <h3 className="mt-2.5 text-[20px] leading-[1.25] font-semibold tracking-tight transition-colors group-hover:text-brand">
        {a.title}
      </h3>
    </a>
  )
}

export function KnowledgeTeaser() {
  const { t } = useLang()
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-x">
        <SectionHead
          label={t('knowledgeLabel')}
          title={t('knowledgeTitle')}
          aside={
            <div className="lg:text-right">
              <TextLink href="#knowledge">Browse the Knowledge Hub</TextLink>
            </div>
          }
        />
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <ArticleCard key={a.title} a={a} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Knowledge() {
  const { t } = useLang()
  const [topic, setTopic] = useState(topics[0])
  const all = topic === topics[0]
  const featured = all ? articles[0] : articles.find((a) => a.topic === topic)
  const rest = articles.filter((a) => a !== featured).slice(0, all ? 6 : 3)

  return (
    <section className="bg-white pt-12 pb-24 lg:pt-20 lg:pb-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="mb-4 text-[14px] font-semibold text-stone">Topics</p>
              <nav aria-label="Topics">
                <ul className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:block lg:overflow-visible lg:border-t lg:border-ink/10 lg:px-0">
                  {topics.map((tp) => (
                    <li key={tp} className="shrink-0 lg:border-b lg:border-ink/10">
                      <button
                        type="button"
                        onClick={() => setTopic(tp)}
                        aria-pressed={topic === tp}
                        className={`group flex min-h-11 w-full items-center justify-between gap-3 px-4 text-left text-[15px] font-medium whitespace-nowrap transition-colors lg:min-h-12 lg:px-0 lg:whitespace-normal ${
                          topic === tp
                            ? 'bg-brand text-white lg:bg-transparent lg:text-brand'
                            : 'bg-paper text-ink/75 hover:text-ink lg:bg-transparent'
                        }`}
                      >
                        {tp}
                        <ArrowUpRight
                          size={16}
                          className={`hidden shrink-0 transition-opacity lg:block ${
                            topic === tp ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                          }`}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-9 lg:pl-6">
            {featured && <FeatureArticle key={featured.title} a={featured} />}
            {!all && (
              <p className="mt-16 border-t border-ink/10 pt-6 text-[14px] font-semibold text-stone">
                More from the Knowledge Hub
              </p>
            )}
            <div className={`grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 ${all ? 'mt-16 border-t border-ink/10 pt-12' : 'mt-8'}`}>
              {rest.map((a) => (
                <ArticleCard key={a.title} a={a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
