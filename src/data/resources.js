// Document centre. Only categories that hold an approved file or a live form are shown.
// Forms, guidelines and policies (outbound exchange application, affiliation request, agreement
// guidelines, student handbook and so on) are added here once Mak-IRO supplies the approved files:
//   { group: 'Forms', title: '...', description: '...', file: '/documents/....pdf', updated: '2026-01-01' }

export const resources = [
  {
    group: 'Forms',
    title: 'Partnership expression of interest',
    description: 'Tell the Office about the partnership you have in mind. Available online.',
    to: '/partner#expression-of-interest',
  },
]

export const resourceGroups = [...new Set(resources.map((r) => r.group))]
