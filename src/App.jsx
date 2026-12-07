import { useState } from 'react'
import { LangProvider } from './i18n'
import Header from './components/Header'
import Hero from './components/Hero'
import { Intro, Mission } from './components/About'
import Community from './components/Community'
import Membership from './components/Membership'
import Events from './components/Events'
import Knowledge from './components/Knowledge'
import { News, Partners } from './components/News'
import { Newsletter, Footer } from './components/Closing'
import JoinDialog from './components/JoinDialog'

export default function App() {
  const [join, setJoin] = useState({ open: false, pathway: '' })
  const openJoin = (pathway = '') => setJoin({ open: true, pathway: typeof pathway === 'string' ? pathway : '' })

  return (
    <LangProvider>
      <Header onJoin={openJoin} />
      <main>
        <Hero onJoin={openJoin} />
        <Intro />
        <Mission />
        <Community />
        <Membership onJoin={openJoin} />
        <Events />
        <Knowledge />
        <News />
        <Partners />
        <Newsletter />
      </main>
      <Footer />
      <JoinDialog open={join.open} pathway={join.pathway} onClose={() => setJoin((j) => ({ ...j, open: false }))} />
    </LangProvider>
  )
}
