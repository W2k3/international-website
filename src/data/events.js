// Events calendar. No sample items: only real events supplied by the Office appear here.
// The European Union - Uganda Research and Study Fair comes from the poster supplied for this build
// (/images/eu-uganda-study-fair.jpg) and the announcement wording supplied for it. The organiser is not
// stated, so the copy stays neutral. The poster says 8:30 - 17:00; the announcement says 8:30 - 16:30.
// Confirm the end time and whether Mak-IRO should list the event. The Register link only shows while
// the event is upcoming.

export const eventCategories = [
  'International conferences',
  'Cultural events',
  'International student orientation',
  'Delegation visits',
  'Public lectures',
  'Partnership events',
  'Exchange information sessions',
]

export const events = [
  {
    slug: 'eu-uganda-research-and-study-fair',
    title: 'European Union – Uganda Research and Study Fair 2026',
    category: 'Exchange information sessions',
    date: '2026-10-08',
    time: '8:30 AM – 4:30 PM',
    venue: 'Freedom Square, Makerere University, Kampala',
    summary:
      'Discover study, scholarship and mobility opportunities in Europe, including Erasmus+, learn more about Uganda – Europe research and innovation cooperation, and explore opportunities for new partnerships in higher education, skills development and research.',
    note: 'Participation is free, but registration is compulsory. If you registered for the previous date, you need to register again for 8 October 2026.',
    registerUrl: 'https://ec.europa.eu/eusurvey/runner/56fe6fa0-ee64-2bfc-204f-b708bc5737c4',
    image: '/images/eu-uganda-study-fair.jpg',
    highlights: [
      {
        src: '/images/IMG_1328.PNG',
        caption:
          'A hugely attended EU - Uganda Research & Study Fair, bringing together nine Ambassadors, the Acting Minister of Education and Sports, Makerere University Acting Vice Chancellor Prof. Sarah Ssali, and hundreds of students from higher education institutions and secondary schools to celebrate 50 years of EU - Uganda cooperation (1976 - 2026). 🇪🇺🇺🇬',
      },
      {
        src: '/images/IMG_1331.PNG',
        caption:
          'The Acting Minister of Education and Sports, Hon. Dr. John Chrysestom Muyingo, in the presence of Makerere University Acting Vice-Chancellor, Prof. Sarah Ssali, and Team Europe representatives from 🇦🇹 Austria, 🇧🇪 Belgium, 🇩🇰 Denmark, 🇫🇷 France, 🇩🇪 Germany, 🇮🇪 Ireland, 🇮🇹 Italy, 🇳🇱 the Netherlands, and 🇸🇪 Sweden, at the EU - UG Research & Study Fair, celebrating 50 years of EU - Uganda partnership (1976 - 2026). 🇪🇺🇺🇬',
      },
      {
        src: '/images/IMG_1319.JPG',
        caption:
          'A vibrant, full-house gathering of students, researchers, and innovators exploring opportunities, exchanging ideas, and building connections at the EU - UG Research & Study Fair, celebrating 50 years of EU - Uganda partnership!',
      },
      {
        src: '/images/IMG_1330.PNG',
        caption: 'A student engaging with one of the participating exhibitors.',
      },
      {
        src: '/images/IMG_1322.PNG',
        caption:
          'Addressing guests at the EU reception, Ambassador Jan Sadek highlighted Uganda’s extraordinary talent and intellectual potential. He noted that the strong interest in European study opportunities and research partnerships reflects Uganda’s ambition to turn knowledge into practical solutions for sustainable development. 🇪🇺🇺🇬',
        href: 'https://x.com/euinug/status/2053123669338005998?s=46',
      },
    ],
  },
]

// Local date (not UTC) so an event stays "upcoming" through its own day in Kampala.
export const isUpcoming = (e) => {
  const n = new Date()
  const pad = (v) => String(v).padStart(2, '0')
  return e.date >= `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`
}
