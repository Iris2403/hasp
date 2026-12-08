// All copy and placeholder content for the prototype lives here, so it can be
// mapped onto WordPress custom post types / ACF fields later.

export const img = (name) => `${import.meta.env.BASE_URL}images/${name}.jpg`

export const navItems = [
  { id: 'about', key: 'about' },
  { id: 'community', key: 'community' },
  { id: 'membership', key: 'membership' },
  { id: 'activities', key: 'activities' },
  { id: 'knowledge', key: 'knowledge' },
  { id: 'news', key: 'news' },
  { id: 'partners', key: 'partners' },
  { id: 'contact', key: 'contact' },
]

export const focusAreas = [
  { label: 'ESG & Corporate Sustainability', href: '#knowledge' },
  { label: 'Circular Economy', href: '#knowledge' },
  { label: 'Climate Action', href: '#knowledge' },
  { label: 'Sustainability Reporting', href: '#knowledge' },
]

export const pillars = [
  {
    key: 'connect',
    text: 'Building a strong, trusted community of sustainability professionals across Greece and its regions.',
  },
  {
    key: 'empower',
    text: 'Supporting professional development, continuous learning and the exchange of practical knowledge.',
  },
  {
    key: 'advance',
    text: 'Promoting best practices and enabling sustainable transformation in business and the public sector.',
  },
  {
    key: 'collaborate',
    text: 'Creating lasting connections between businesses, academia, institutions and civil society.',
  },
]

export const communityGroups = [
  {
    title: 'Sustainability professionals',
    text: 'Practitioners leading sustainability strategy, operations and change on the ground.',
    image: 'c-professionals',
    span: 'feature',
  },
  {
    title: 'Corporate leaders',
    text: 'Directors and executives embedding sustainability in governance and strategy.',
    image: 'c-leaders',
  },
  {
    title: 'ESG specialists',
    text: 'Analysts, consultants and reporting experts translating data into decisions.',
    image: 'c-esg',
  },
  {
    title: 'Academics & researchers',
    text: 'Universities and research centres generating the evidence the transition needs.',
    image: 'c-academics',
  },
  {
    title: 'Organisations & businesses',
    text: 'Companies and institutions committed to measurable sustainable performance.',
    image: 'c-organisations',
  },
]

export const benefits = [
  { title: 'Professional networking', text: 'Meet peers across sectors, disciplines and regions of Greece.' },
  { title: 'Knowledge sharing', text: 'Working groups and peer exchanges on the questions that matter now.' },
  { title: 'Events & workshops', text: 'Member access to conferences, masterclasses and closed-door roundtables.' },
  { title: 'Resources & publications', text: 'Guidance notes, briefings and research curated for practitioners.' },
  { title: 'Professional visibility', text: 'Opportunities to speak, publish and be recognised for your expertise.' },
  { title: 'Collaboration', text: 'Join projects that connect business, academia and public institutions.' },
]

export const pathways = [
  {
    title: 'Professional',
    who: 'For individuals working in sustainability, ESG, climate or related fields.',
  },
  {
    title: 'Organisation',
    who: 'For companies and institutions that want to engage their teams in the community.',
  },
  {
    title: 'Academic & early career',
    who: 'For researchers, educators, students and professionals starting their path.',
  },
]

export const eventTypes = ['All', 'Conference', 'Workshop', 'Webinar', 'Networking', 'Forum']

export const events = [
  {
    type: 'Conference',
    day: '14',
    month: 'May',
    title: 'Annual Sustainability Leadership Conference',
    text: 'A full day of keynotes and panels on the next decade of sustainable business in Greece.',
    place: 'Athens',
    format: 'In person',
    image: 'e-conference',
  },
  {
    type: 'Workshop',
    day: '03',
    month: 'Apr',
    title: 'Double materiality in practice',
    text: 'A hands-on workshop for teams preparing their first sustainability statements.',
    place: 'Thessaloniki',
    format: 'In person',
    image: 'e-workshop',
  },
  {
    type: 'Webinar',
    day: '19',
    month: 'Mar',
    title: 'Understanding the EU Taxonomy',
    text: 'An introduction to eligibility, alignment and disclosure for Greek companies.',
    place: 'Online',
    format: 'Webinar',
    image: 'e-webinar',
  },
  {
    type: 'Networking',
    day: '27',
    month: 'Feb',
    title: 'Members’ evening: new voices in sustainability',
    text: 'An informal evening for members and guests to meet, share and connect.',
    place: 'Athens',
    format: 'In person',
    image: 'e-networking',
  },
  {
    type: 'Forum',
    day: '10',
    month: 'Jun',
    title: 'Islands & the green transition forum',
    text: 'Regional voices on energy, water, tourism and resilience on the Greek islands.',
    place: 'Heraklion',
    format: 'Hybrid',
    image: 'e-forum',
  },
]

export const topics = [
  'All topics',
  'ESG & Corporate Sustainability',
  'Circular Economy',
  'Sustainable Development',
  'Climate Action',
  'Sustainability Reporting',
  'Green Transition',
  'EU Sustainability Policies',
]

export const articles = [
  {
    topic: 'Sustainability Reporting',
    title: 'From compliance to strategy: what the first reporting cycles can teach us',
    text: 'How leading teams are using disclosure requirements to sharpen strategy, not just fill templates.',
    read: '8 min read',
    kind: 'Long read',
    image: 'k-reporting',
  },
  {
    topic: 'Circular Economy',
    title: 'Designing out waste in Greek manufacturing',
    text: 'Practical steps from material audits to take-back schemes.',
    read: '6 min read',
    kind: 'Guide',
    image: 'k-circular',
  },
  {
    topic: 'ESG & Corporate Sustainability',
    title: 'Building an ESG data model your board will trust',
    text: 'Governance, ownership and controls for sustainability data.',
    read: '7 min read',
    kind: 'Briefing',
    image: 'k-esg',
  },
  {
    topic: 'Climate Action',
    title: 'Climate adaptation for Mediterranean landscapes',
    text: 'How heat, drought and water stress are reshaping risk for Greek organisations.',
    read: '5 min read',
    kind: 'Analysis',
    image: 'k-climate',
  },
  {
    topic: 'EU Sustainability Policies',
    title: 'A practitioner’s map of EU sustainability legislation',
    text: 'Where the main frameworks meet, overlap and diverge.',
    read: '10 min read',
    kind: 'Explainer',
    image: 'k-policy',
  },
  {
    topic: 'Green Transition',
    title: 'Skills for the green transition: closing the gap',
    text: 'Which competences employers are looking for, and how to build them.',
    read: '6 min read',
    kind: 'Insight',
    image: 'k-transition',
  },
  {
    topic: 'Sustainable Development',
    title: 'Localising the Sustainable Development Goals',
    text: 'How municipalities and companies can work towards shared targets.',
    read: '7 min read',
    kind: 'Case study',
    image: 'k-development',
  },
]

export const news = {
  featured: {
    tag: 'Association',
    date: '2 December 2026',
    title: 'A new professional home for sustainability in Greece',
    text: 'Why a community of practitioners matters now, and how the association plans to bring together expertise from business, academia and public institutions.',
    image: 'n-featured',
  },
  items: [
    {
      tag: 'Insights',
      date: '24 November 2026',
      title: 'Five questions every sustainability team should ask in 2027',
      image: 'n-solar',
    },
    {
      tag: 'Policy',
      date: '12 November 2026',
      title: 'Grid, storage and the pace of the energy transition',
      image: 'n-grid',
    },
    {
      tag: 'Community',
      date: '29 October 2026',
      title: 'Introducing the working groups: an open call to members',
      image: 'n-hands',
    },
  ],
  archive: [
    { tag: 'Events', date: '15 October 2026', title: 'Save the date: the first HASP members’ assembly' },
    { tag: 'Insights', date: '2 October 2026', title: 'What Greek SMEs need from sustainability reporting guidance' },
    { tag: 'Europe', date: '18 September 2026', title: 'Notes from the European network of sustainability professionals' },
    { tag: 'Policy', date: '4 September 2026', title: 'Understanding the latest changes to EU sustainability disclosure rules' },
  ],
}

export const partnerGroups = [
  { title: 'Academic institutions', text: 'Universities and research centres', count: 4 },
  { title: 'Business & industry', text: 'Companies and sector bodies', count: 4 },
  { title: 'Public & civil society', text: 'Institutions and organisations', count: 4 },
]

export const footerColumns = [
  {
    title: 'Association',
    links: [
      { label: 'About us', href: '#about' },
      { label: 'EASP membership', href: '#partners' },
      { label: 'Our community', href: '#community' },
      { label: 'Partners', href: '#partners' },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Membership', href: '#membership' },
      { label: 'Activities & events', href: '#activities' },
      { label: 'Members’ area', href: '#members' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Knowledge hub', href: '#knowledge' },
      { label: 'News & insights', href: '#news' },
      { label: 'Publications', href: '#knowledge' },
    ],
  },
]

export const membersFeatures = [
  { title: 'Member profile', text: 'Manage your details, interests and membership status in one place.' },
  { title: 'Online payments', text: 'Pay or renew your membership fee securely by card through the website.' },
  { title: 'Member directory', text: 'Find and connect with other members by expertise, sector and region.' },
  { title: 'Members-only resources', text: 'Presentations, recordings, templates and working group documents.' },
  { title: 'Event registration', text: 'Book places at events, with member rates applied automatically.' },
  { title: 'Invoices & receipts', text: 'Download receipts for membership fees and event bookings.' },
]
