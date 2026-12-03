export const office = {
  name: 'International Relations Office',
  short: 'Mak-IRO',
  university: 'Makerere University',
  tagline: 'Connecting Makerere to the World.',
  email: 'international@mak.ac.ug',
  phone: '+256-414-531 925',
  phoneHref: 'tel:+256414531925',
  address: ['International Relations Office', 'Makerere University', 'Kampala, Uganda'],
  summary:
    "The International Relations Office is a strategic unit operating under the Office of the Vice Chancellor, coordinating Makerere University's international engagement, global partnerships and cross-border academic cooperation.",
}

// The live Mak-IRO page lists only these two accounts (X @MakerereGlobal, Facebook MakerereGlobal).
// Profile URLs are built from those handles. Confirm them with the Office before launch.
export const socials = [
  { label: 'X', href: 'https://x.com/MakerereGlobal', icon: 'Twitter' },
  { label: 'Facebook', href: 'https://www.facebook.com/MakerereGlobal', icon: 'Facebook' },
]

// University admissions portal. Admission is handled by the Academic Registrar, not Mak-IRO.
export const admissionsUrl = 'https://admissions.mak.ac.ug'

export const nav = [
  {
    label: 'About',
    to: '/about',
    blurb: 'Who we are and what the Office is mandated to do.',
    children: [
      { label: 'About Mak-IRO', to: '/about' },
      { label: 'Mandate & strategic focus', to: '/about#mandate' },
      { label: 'Leadership & staff', to: '/leadership' },
      { label: 'History & milestones', to: '/about#history' },
    ],
  },
  {
    label: 'Global engagement',
    to: '/global-engagement',
    blurb: 'The six areas through which Makerere works with the world.',
    children: [
      { label: 'International partnerships', to: '/global-engagement/partnerships' },
      { label: 'Student & staff exchanges', to: '/global-engagement/exchanges' },
      { label: 'Visiting scholars & researchers', to: '/global-engagement/visiting-scholars' },
      { label: 'International students', to: '/international-students' },
      { label: 'Cultural & academic exchanges', to: '/global-engagement/cultural-exchanges' },
      { label: 'MoUs & agreements', to: '/global-engagement/agreements' },
    ],
  },
  {
    label: 'Opportunities',
    to: '/opportunities',
    blurb: 'Study abroad, exchange programmes and visiting scholars.',
    children: [
      { label: 'Study abroad', to: '/opportunities/study-abroad' },
      { label: 'Exchange programmes', to: '/opportunities#exchange' },
      { label: 'Visiting scholars', to: '/opportunities#visiting' },
    ],
  },
  {
    label: 'News & events',
    to: '/news',
    blurb: 'Partnership signings, delegations, student life and what is coming up.',
    children: [
      { label: 'News', to: '/news' },
      { label: 'Events', to: '/events' },
      { label: 'Global stories', to: '/news?category=Global%20stories' },
    ],
  },
  {
    label: 'Resources',
    to: '/resources',
    blurb: 'Forms, guidelines and answers to common questions.',
    children: [
      { label: 'Forms & documents', to: '/resources' },
      { label: 'Frequently asked questions', to: '/faq' },
    ],
  },
  { label: 'Contact', to: '/contact' },
]
