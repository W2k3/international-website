// The six core areas of Mak-IRO's mandate, as published on global.mak.ac.ug.
// Titles follow the corrected blueprint (agreements given their own name, since the
// source page repeats area 02's heading for area 05).

export const areas = [
  {
    slug: 'exchanges',
    n: '01',
    icon: 'ArrowLeftRight',
    title: 'Student & staff exchanges',
    short: 'Semester and short-term exchanges, academic visits, internships and fellowships.',
    heading: 'Expand your world through academic mobility.',
    body: [
      'The International Relations Office facilitates and coordinates international student and staff mobility programmes, including semester and short-term exchanges, academic visits, internships, fellowships and capacity-building initiatives.',
      'For incoming international students, the Office supports credit transfer and academic recognition in collaboration with the Academic Registrar, academic units and relevant approval structures.',
      'For outgoing Makerere students, Mak-IRO provides information and guidance on study-abroad opportunities, partner universities, exchange programmes, credit equivalency and transfer processes.',
    ],
    lists: [
      {
        title: 'Mobility the Office coordinates',
        items: [
          'Semester exchanges',
          'Short-term exchanges',
          'Academic visits',
          'Internships',
          'Fellowships',
          'Capacity-building initiatives',
        ],
      },
    ],
    images: [
      {
        src: '/images/exchange-norway-field.webp',
        caption: 'Makerere University hosts exchange students from Norway for field-based learning in Uganda.',
      },
      {
        src: '/images/exchange-germany-freedom-square.webp',
        caption: 'Exchange students from Germany at Freedom Square after orientation.',
      },
    ],
    cta: { label: 'Explore exchanges', to: '/global-engagement/exchanges' },
  },
  {
    slug: 'partnerships',
    n: '02',
    icon: 'Handshake',
    title: 'International collaborations & partnerships',
    short: 'Institutional relationships with universities, research institutes and global networks.',
    heading: 'Partners in global progress.',
    body: [
      'Mak-IRO supports the development and management of institutional collaborations that support teaching, research, innovation, joint programmes, conferences and capacity development, strengthening Makerere University’s global footprint.',
    ],
    lists: [
      {
        title: 'Who we collaborate with',
        items: [
          'Universities',
          'Research institutes',
          'International organisations',
          'Global networks',
        ],
      },
      {
        title: 'What collaborations support',
        items: ['Teaching', 'Research', 'Innovation', 'Joint programmes', 'Conferences', 'Capacity development'],
      },
    ],
    images: [
      {
        src: '/images/mou-uwe.webp',
        caption: 'Mak and the University of the West of England sign an MoU to advance research, innovation and skills development.',
      },
      {
        src: '/images/mou-oregon-state.webp',
        caption: 'Mak and Oregon State University sign a cooperation agreement.',
      },
      {
        src: '/images/italian-ethnographic-mission.webp',
        caption: 'Makerere marks 40 years of cultural and academic cooperation with the Italian Ethnographic Mission.',
      },
      {
        src: '/images/mou-fukui.webp',
        caption: 'Makerere University signs an MoU with Fukui University to enhance research, teacher development and STEM education.',
      },
      {
        src: '/images/mou-kampala-geopolitics.webp',
        caption: 'Makerere University and international partners sign an MoU for the 9th Kampala Geopolitics Conference.',
      },
      {
        src: '/images/mou-notre-dame.webp',
        caption: 'Makerere University and the University of Notre Dame sign an MoU to enhance collaboration.',
      },
    ],
    cta: { label: 'Explore our partnerships', to: '/global-engagement/partnerships' },
  },
  {
    slug: 'visiting-scholars',
    n: '03',
    icon: 'GraduationCap',
    title: 'Visiting scholars & researchers',
    short: 'Hosting visiting professors, scholars, researchers and fellows, with guidance on affiliation and approvals.',
    heading: 'Bringing global expertise to Makerere.',
    body: [
      'The International Relations Office coordinates the hosting of visiting professors, scholars, researchers and fellows from partner institutions worldwide.',
      'Mak-IRO provides guidance on affiliation processes, institutional approvals and coordination with host colleges and departments to facilitate meaningful academic engagement.',
    ],
    lists: [
      {
        title: 'The Office coordinates the hosting of',
        items: ['Visiting professors', 'Visiting scholars', 'Researchers', 'Fellows'],
      },
    ],
    images: [
      {
        src: '/images/public-lecture-research.webp',
        caption: 'A public lecture on research collaboration across borders.',
      },
    ],
    cta: { label: 'Visiting scholars', to: '/global-engagement/visiting-scholars' },
  },
  {
    slug: 'international-students',
    n: '04',
    icon: 'Users',
    title: 'International student recruitment & welfare',
    short: 'Recruiting qualified international students and supporting their orientation, immigration guidance and integration.',
    heading: 'Your gateway to academic excellence in Africa.',
    body: [
      'Mak-IRO plays a central role in international student recruitment and supports international students throughout their Makerere experience.',
      'The Office works with diplomatic missions, education promotion bodies and partner institutions to attract qualified international students to Makerere University.',
    ],
    lists: [
      {
        title: 'Welfare support includes',
        items: [
          'Orientation',
          'Immigration guidance',
          'Institutional integration',
          'Coordination with relevant University units',
        ],
      },
    ],
    images: [
      {
        src: '/images/intl-students-orientation-2026.webp',
        caption: 'International students from different African and international backgrounds after orientation, A-Y 2026/2027.',
      },
    ],
    cta: { label: 'International student support', to: '/international-students' },
    route: '/international-students',
  },
  {
    slug: 'agreements',
    n: '05',
    icon: 'FileSignature',
    title: 'International agreements & cooperation',
    short: 'Coordinating MoUs, MoAs and related cooperation instruments, with the Directorate of Legal Affairs.',
    heading: 'Building structured global cooperation.',
    body: [
      'The Office coordinates initiating units and external partners, supports negotiations, ensures alignment with institutional priorities and facilitates the operationalisation of approved agreements.',
      'This work is done in close collaboration with and under the mandate of the Directorate of Legal Affairs, which holds primary responsibility for the legal review, approval and custodianship of all University agreements.',
    ],
    lists: [
      {
        title: 'Mak-IRO facilitates international',
        items: [
          'Memoranda of Understanding (MoUs)',
          'Memoranda of Agreement (MoAs)',
          'Related cooperation instruments',
        ],
      },
    ],
    images: [
      {
        src: '/images/mou-koica.webp',
        caption: 'Prof. Barnabas Nawangwe and Dr. JinGo Shon sign an MoU to improve e-learning with KOICA as other officials witness.',
      },
      {
        src: '/images/mou-lshtm.webp',
        caption: 'Makerere University CHS and the London School of Hygiene & Tropical Medicine strengthen their partnership through a new MoU.',
      },
      {
        src: '/images/mou-uwe.webp',
        caption: 'Mak and the University of the West of England sign an MoU to advance research, innovation and skills development.',
      },
    ],
    cta: { label: 'MoUs & agreements', to: '/global-engagement/agreements' },
  },
  {
    slug: 'cultural-exchanges',
    n: '06',
    icon: 'Landmark',
    title: 'Cultural & academic exchanges',
    short: 'International days, exhibitions and public lectures, with links to embassies and high commissions.',
    heading: 'Connecting people. Sharing knowledge. Building understanding.',
    body: [
      'Mak-IRO promotes cultural diplomacy and academic exchange activities that foster intercultural understanding, global citizenship and people-to-people connections.',
      'The Office maintains institutional relationships with diplomatic missions, embassies and high commissions, and their education and cultural sections. These relationships support academic cooperation, scholarships, exchange programmes, visiting delegations and policy-level engagement in higher education diplomacy.',
    ],
    lists: [
      {
        title: 'Activities that foster',
        items: [
          'Intercultural understanding',
          'Global citizenship',
          'People-to-people connections',
        ],
      },
      {
        title: 'Activities include',
        items: [
          'International days',
          'Cultural exhibitions',
          'Public lectures',
          'Collaborative academic events',
        ],
      },
      {
        title: 'Relationships with',
        items: ['Diplomatic missions', 'Embassies', 'High commissions', 'Their education and cultural sections'],
      },
    ],
    images: [
      {
        src: '/images/cultural-exhibition-banyarwanda.webp',
        caption: 'The Inter-University Council of Banyarwanda Students in Uganda cultural exhibition.',
      },
      {
        src: '/images/youth-conference-turkey.webp',
        caption: 'Makerere students share experiences, connections and inspiration at the inaugural For Youth, By Youth Conference in Turkey.',
      },
    ],
    cta: { label: 'Cultural exchanges', to: '/global-engagement/cultural-exchanges' },
  },
]

export const areaLink = (a) => a.route ?? `/global-engagement/${a.slug}`
export const findArea = (slug) => areas.find((a) => a.slug === slug)
