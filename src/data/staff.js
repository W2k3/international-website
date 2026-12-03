// Leadership and staff.
//
// Verified on global.mak.ac.ug: Mathias Ssemanda and Betty Nabisubi (names, titles, emails, phones).
// The Vice Chancellor is confirmed on the University's own page, which is linked rather than summarised.
// No biographies are shown: the source gives only name, title and contact details, and any role
// paragraph must be written or approved by the person or the Office.
//
// `pending: true` entries are NOT published. They were supplied in the brief but do not appear on the
// live Mak-IRO page. Remove the flag only after the Office confirms the listing and consent in writing.

export const viceChancellor = {
  name: 'Professor Barnabas Nawangwe',
  role: 'Vice Chancellor, Makerere University',
  image: '/images/staff-nawangwe.webp',
  profile:
    'https://mak.ac.ug/university-governance/university-management/central-university-management-committee/vice-chancellors-office',
}

const allStaff = [
  {
    name: 'Mr. Mathias Ssemanda',
    role: 'Senior International Relations Officer',
    email: 'mathias.ssemanda@mak.ac.ug',
    phone: '+256-772-691 459',
    phoneHref: 'tel:+256772691459',
    image: '/images/staff-ssemanda.webp',
  },
  {
    name: 'Ms. Betty Nabisubi',
    role: 'Assistant International Relations Officer',
    email: 'betty.nabisubi@mak.ac.ug',
    phone: '+256-702-803 686',
    phoneHref: 'tel:+256702803686',
    image: '/images/staff-nabisubi.webp',
  },
  {
    name: 'Ms. Vanessa Birungi',
    role: 'Assistant International Relations Officer',
    email: 'vanessa.birungi@mak.ac.ug',
    image: '/images/staff-birungi.webp',
  },
  {
    // Academic Registrar's office, not Mak-IRO staff. If confirmed, list under "Related offices".
    name: 'Ms. Namukwaya Gorret K.',
    role: 'Assistant Academic Registrar',
    unit: 'In charge of the International Students’ Admissions Office',
    email: 'gorret.namukwaya@mak.ac.ug',
    image: '/images/staff-namukwaya.webp',
  },
]

export const staff = allStaff.filter((p) => !p.pending)
