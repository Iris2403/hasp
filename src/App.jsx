import { useEffect, useState } from 'react'
import { LangProvider, useLang } from './i18n'
import { useRoute } from './router'
import Header from './components/Header'
import Hero from './components/Hero'
import { Intro, Mission } from './components/About'
import Community from './components/Community'
import Membership, { MembersArea, MembersAreaStrip, MembershipTeaser } from './components/Membership'
import Events, { EventsTeaser } from './components/Events'
import Knowledge, { KnowledgeTeaser } from './components/Knowledge'
import { News, Partners } from './components/News'
import { Newsletter, Footer } from './components/Closing'
import { EaspFeature, EaspStrip, PageHeader } from './components/Brand'
import Contact from './components/Contact'
import JoinDialog from './components/JoinDialog'

// One entry per page. Each maps to a WordPress page/template later.
function Page({ route, onJoin }) {
  const { t } = useLang()
  switch (route) {
    case 'about':
      return (
        <>
          <PageHeader image="intro" label={t('about')} title={t('aboutTitle')}>
            An independent professional community for those who make sustainability work in practice.
          </PageHeader>
          <Intro />
          <Mission />
          <section className="bg-paper py-24 lg:py-32">
            <div className="container-x">
              <EaspFeature />
            </div>
          </section>
        </>
      )
    case 'community':
      return (
        <>
          <PageHeader image="c-professionals" label={t('community')} title={t('communityTitle')}>
            HASP brings together specialists, senior leaders, researchers and the organisations that employ
            them.
          </PageHeader>
          <Community head={false} />
        </>
      )
    case 'membership':
      return (
        <>
          <PageHeader image="membership" label={t('membership')} title={t('membershipLabel')}>
            Join a growing network of sustainability professionals across Greece.
          </PageHeader>
          <Membership onJoin={onJoin} />
          <MembersAreaStrip />
        </>
      )
    case 'activities':
      return (
        <>
          <PageHeader image="e-conference" label={t('activities')} title={t('activitiesTitle')}>
            Conferences, workshops, webinars, networking evenings and forums throughout the year.
          </PageHeader>
          <Events />
        </>
      )
    case 'knowledge':
      return (
        <>
          <PageHeader image="k-reporting" label={t('knowledge')} title={t('knowledgeTitle')}>
            Articles, guides and briefings on ESG, reporting, climate and the green transition.
          </PageHeader>
          <Knowledge />
        </>
      )
    case 'news':
      return (
        <>
          <PageHeader label={t('news')} title={t('newsTitle')} />
          <News />
        </>
      )
    case 'partners':
      return (
        <>
          <PageHeader image="c-organisations" label={t('partners')} title={t('partnersLabel')}>
            Our European network and the organisations we work with.
          </PageHeader>
          <Partners />
        </>
      )
    case 'contact':
      return (
        <>
          <PageHeader image="intro-acropolis" label={t('contact')} title={t('contactTitle')}>
            Questions about membership, events or collaboration? We would be glad to hear from you.
          </PageHeader>
          <Contact />
        </>
      )
    case 'members':
      return (
        <>
          <PageHeader image="k-esg" label={t('members')} title={t('members')}>
            A private space for members, with online payments. Planned for a later phase of the website.
          </PageHeader>
          <MembersArea onJoin={onJoin} />
        </>
      )
    default:
      return (
        <>
          <Hero onJoin={onJoin} />
          <EaspStrip />
          <Intro teaser />
          <Mission />
          <MembershipTeaser onJoin={onJoin} />
          <EventsTeaser />
          <KnowledgeTeaser />
          <News teaser />
        </>
      )
  }
}

function Shell() {
  const route = useRoute()
  const [join, setJoin] = useState({ open: false, pathway: '' })
  const openJoin = (pathway = '') => setJoin({ open: true, pathway: typeof pathway === 'string' ? pathway : '' })
  const { t } = useLang()

  useEffect(() => {
    document.title = route === 'home' ? 'HASP Website Prototype' : `${t(route)} | HASP`
  }, [route, t])

  return (
    <>
      <Header route={route} onJoin={openJoin} />
      <main key={route}>
        <Page route={route} onJoin={openJoin} />
        <Newsletter />
      </main>
      <Footer />
      <JoinDialog open={join.open} pathway={join.pathway} onClose={() => setJoin((j) => ({ ...j, open: false }))} />
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  )
}
