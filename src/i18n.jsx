import { createContext, useContext, useEffect, useState } from 'react'

// Interface strings and section headings in English and Greek.
// Long-form card content stays in English in this prototype.
const dict = {
  en: {
    orgName: 'Hellenic Association of Sustainability Professionals',
    about: 'About Us',
    community: 'Our Community',
    membership: 'Membership',
    activities: 'Activities',
    knowledge: 'Knowledge Hub',
    news: 'News',
    contact: 'Contact',
    partners: 'Partners',
    members: 'Members’ area',
    home: 'Home',
    aboutTitle: 'About HASP',
    join: 'Become a Member',
    discover: 'Discover Our Community',
    heroTitle: 'Shaping the Future of Sustainability in Greece.',
    heroText:
      'Connecting professionals, advancing knowledge and accelerating the transition towards a sustainable future.',
    focus: 'Focus areas',
    introLabel: 'Who we are',
    introTitle: 'Bringing Sustainability Professionals Together.',
    missionLabel: 'Our mission',
    missionTitle: 'A professional community built to move sustainability from ambition to practice.',
    connect: 'Connect',
    empower: 'Empower',
    advance: 'Advance',
    collaborate: 'Collaborate',
    communityLabel: 'Our community',
    communityTitle: 'The people and organisations driving the transition.',
    membershipLabel: 'Membership',
    membershipTitle: 'Become Part of the Sustainability Community.',
    activitiesLabel: 'Activities & events',
    activitiesTitle: 'Where the community meets, learns and debates.',
    knowledgeLabel: 'Knowledge hub',
    knowledgeTitle: 'Insight and guidance for sustainability practitioners.',
    newsLabel: 'News & insights',
    newsTitle: 'Latest from the association.',
    partnersLabel: 'Partners & collaborations',
    partnersTitle: 'Working together across sectors.',
    newsletterTitle: 'Stay Connected. Stay Informed. Drive Change.',
    subscribe: 'Subscribe',
    readMore: 'Read more',
    viewAll: 'View all',
    easpMember: 'Proud member of the European Association of Sustainability Professionals',
    contactTitle: 'Get in touch.',
  },
  el: {
    orgName: 'Ελληνική Ένωση Επαγγελματιών Βιωσιμότητας',
    about: 'Σχετικά',
    community: 'Κοινότητα',
    membership: 'Μέλη',
    activities: 'Δράσεις',
    knowledge: 'Γνώση',
    news: 'Νέα',
    contact: 'Επικοινωνία',
    partners: 'Συνεργασίες',
    members: 'Περιοχή μελών',
    home: 'Αρχική',
    aboutTitle: 'Σχετικά με την HASP',
    join: 'Γίνετε Μέλος',
    discover: 'Γνωρίστε την Κοινότητα',
    heroTitle: 'Διαμορφώνουμε το μέλλον της βιωσιμότητας στην Ελλάδα.',
    heroText:
      'Συνδέουμε επαγγελματίες, προάγουμε τη γνώση και επιταχύνουμε τη μετάβαση σε ένα βιώσιμο μέλλον.',
    focus: 'Θεματικές',
    introLabel: 'Ποιοι είμαστε',
    introTitle: 'Φέρνουμε κοντά τους επαγγελματίες της βιωσιμότητας.',
    missionLabel: 'Η αποστολή μας',
    missionTitle: 'Μια επαγγελματική κοινότητα που μετατρέπει τη φιλοδοξία σε πράξη.',
    connect: 'Συνδέουμε',
    empower: 'Ενδυναμώνουμε',
    advance: 'Προάγουμε',
    collaborate: 'Συνεργαζόμαστε',
    communityLabel: 'Η κοινότητά μας',
    communityTitle: 'Οι άνθρωποι και οι οργανισμοί που οδηγούν τη μετάβαση.',
    membershipLabel: 'Ιδιότητα μέλους',
    membershipTitle: 'Γίνετε μέρος της κοινότητας της βιωσιμότητας.',
    activitiesLabel: 'Δράσεις & εκδηλώσεις',
    activitiesTitle: 'Εκεί όπου η κοινότητα συναντιέται, μαθαίνει και συζητά.',
    knowledgeLabel: 'Κέντρο γνώσης',
    knowledgeTitle: 'Γνώση και καθοδήγηση για επαγγελματίες της βιωσιμότητας.',
    newsLabel: 'Νέα & απόψεις',
    newsTitle: 'Τα τελευταία νέα της Ένωσης.',
    partnersLabel: 'Συνεργασίες',
    partnersTitle: 'Συνεργαζόμαστε πέρα από τομείς και κλάδους.',
    newsletterTitle: 'Μείνετε συνδεδεμένοι. Μείνετε ενημερωμένοι. Οδηγήστε την αλλαγή.',
    subscribe: 'Εγγραφή',
    readMore: 'Διαβάστε περισσότερα',
    viewAll: 'Όλα',
    easpMember: 'Μέλος της Ευρωπαϊκής Ένωσης Επαγγελματιών Βιωσιμότητας',
    contactTitle: 'Επικοινωνήστε μαζί μας.',
  },
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('hasp-lang') || 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('hasp-lang', lang)
    } catch {
      /* storage unavailable: keep in memory only */
    }
  }, [lang])

  const t = (key) => dict[lang][key] ?? dict.en[key] ?? key
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
