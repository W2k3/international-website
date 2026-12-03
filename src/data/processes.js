// Roles as stated on global.mak.ac.ug. The detailed proposal process is still to be supplied by the Office.
export const agreementSteps = [
  { t: 'Initiating unit', d: 'A Makerere college, school or unit and an external partner propose a collaboration.' },
  { t: 'Mak-IRO coordination', d: 'The Office coordinates both sides, supports negotiation and checks alignment with institutional priorities.' },
  { t: 'Legal review & approval', d: 'The Directorate of Legal Affairs reviews, approves and keeps custody of the agreement.' },
  { t: 'Implementation', d: 'Mak-IRO supports the partners to put the approved agreement into practice.' },
]

// Study abroad. The source supports only: information on partner universities and exchange and
// mobility programmes, and advice on credit equivalency and transfer. Steps marked `pending` are
// not published anywhere yet; they render as "to be confirmed" until Mak-IRO supplies the process.
export const studyAbroadSteps = [
  { t: 'Explore opportunities', d: 'Find partner universities and exchange and mobility programmes. Mak-IRO provides the information.' },
  { t: 'Check eligibility', d: 'Eligibility requirements will be published here.', pending: true },
  { t: 'Apply', d: 'The application process and periods will be published here.', pending: true },
  { t: 'Selection & nomination', d: 'Details will be published here.', pending: true },
  { t: 'Host university application', d: 'Details will be published here.', pending: true },
  { t: 'Pre-departure', d: 'Travel, academic and documentation guidance will be published here.', pending: true },
  { t: 'Go global', d: 'Begin your international academic experience.' },
  { t: 'Credit recognition', d: 'Mak-IRO advises on credit equivalency and transfer processes so that your academic progression continues.' },
]

// International student support. Only what the Mak-IRO page states, plus links to the units that own
// the rest. `href` items leave the site. Accommodation, health insurance, student services and
// completion procedures are NOT listed: they are not on either source site and need the Office.
export const studentJourney = [
  {
    key: 'before',
    label: 'Before you arrive',
    icon: 'PlaneTakeoff',
    items: [
      { t: 'Recruitment through diplomatic missions, education promotion bodies and partner institutions' },
      { t: 'Apply through the University admissions portal', href: 'https://admissions.mak.ac.ug' },
      { t: 'Immigration guidance' },
    ],
  },
  {
    key: 'arrive',
    label: 'When you arrive',
    icon: 'PlaneLanding',
    items: [{ t: 'Orientation' }, { t: 'Institutional integration' }, { t: 'Coordination with relevant University units' }],
  },
  {
    key: 'during',
    label: 'During your stay',
    icon: 'Home',
    items: [
      { t: 'International student welfare' },
      { t: 'Cultural and academic exchange activities', to: '/global-engagement/cultural-exchanges' },
    ],
  },
  {
    key: 'leave',
    label: 'Before you leave',
    icon: 'Luggage',
    items: [
      { t: 'Academic records are handled by the Academic Registrar' },
      { t: 'Stay connected with Makerere’s alumni network', href: 'https://advancement.mak.ac.ug/alumni' },
    ],
  },
]

export const partnershipAreas = [
  { t: 'Academic collaboration', icon: 'BookOpen' },
  { t: 'Research collaboration', icon: 'Microscope' },
  { t: 'Student mobility', icon: 'GraduationCap' },
  { t: 'Staff mobility', icon: 'ArrowLeftRight' },
  { t: 'Joint programmes', icon: 'Handshake' },
  { t: 'Capacity development', icon: 'Award' },
  { t: 'Innovation', icon: 'Lightbulb' },
  { t: 'Conferences & knowledge exchange', icon: 'Presentation' },
]
