const lastUpdated = '2026-12-15'
const lastUpdatedDate = new Date(lastUpdated)
if (Number.isNaN(lastUpdatedDate.getTime())) {
  throw new Error(`siteConfig.lastUpdated is not a valid ISO date: ${lastUpdated}`)
}

export const siteConfig = {
  name: 'Greg Overton',
  tagline:
    'I bring complex systems together and turn them into products that actually work in the real world, for the business and the people who use them.',
  description:
    'Personal site of Greg Overton — engineer leading AI adoption at Stoke Space and building real systems across rocketry, sailing, IoT, and agentic AI.',
  url: process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://gregoverton.com',
  lastUpdated,
  lastUpdatedLabel: new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(lastUpdatedDate),
  author: {
    name: 'Greg Overton',
    location: 'Seattle, WA',
    coordinates: '47.6°N · 122.3°W',
    github: 'https://github.com/The-Greg-O',
    linkedin: 'https://linkedin.com/in/gregoryoverton',
    employerName: 'Stoke Space',
    employerUrl: 'https://www.stokespace.com',
    employerDescription: 'the company building fully reusable rockets',
  },
  links: {
    repo: 'https://github.com/The-Greg-O/greg-overton-site',
  },
} as const

export type SiteConfig = typeof siteConfig
