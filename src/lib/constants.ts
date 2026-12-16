const lastUpdated = '2026-12-15'
const lastUpdatedDate = new Date(lastUpdated)
if (Number.isNaN(lastUpdatedDate.getTime())) {
  throw new Error(`siteConfig.lastUpdated is not a valid ISO date: ${lastUpdated}`)
}

const firstName = 'Greg'
const lastName = 'Overton'
const name = `${firstName} ${lastName}`

export const siteConfig = {
  name,
  tagline:
    'I bring complex systems together and turn them into products that actually work in the real world, for the business and the people who use them.',
  description:
    'Personal site of Greg Overton — engineer leading AI adoption at Stoke Space and building real systems across rocketry, sailing, IoT, and agentic AI.',
  url: process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://gregoverton.com',
  lastUpdated,
  copyrightYear: new Date().getFullYear(),
  lastUpdatedLabel: new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(lastUpdatedDate),
  author: {
    name,
    firstName,
    lastName,
    username: 'The-Greg-O',
    topics: [
      'Internet of Things',
      'Edge computing',
      'Machine learning',
      'Agentic AI',
      'Systems integration',
      'Sailing technology',
      'Rocketry',
    ],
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

export const sections = [
  { id: 'now', label: 'Now', heading: 'now-heading' },
  { id: 'career', label: 'Career', heading: 'path' },
  { id: 'projects', label: 'Projects', heading: 'work' },
  { id: 'contact', label: 'Contact', heading: 'signal' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const profiles = [
  { label: 'LinkedIn', href: siteConfig.author.linkedin },
  { label: 'GitHub', href: siteConfig.author.github },
] as const

export const labels = {
  missing: '404',
  lost: 'Signal lost',
  missingPage: 'The page you’re looking for doesn’t exist or has been moved.',
  home: 'Go home',
  all: 'All',
  filter: 'Filter projects by category',
  project: 'project',
  projects: 'projects',
  contact: 'LinkedIn and GitHub are the best ways to reach me.',
  source: 'Source',
  updated: 'Last updated',
  pause: 'Pause ticker',
  play: 'Resume ticker',
  current: 'Current role',
  skip: 'Skip to content',
  navigation: 'Page sections',
  portrait: `Caricature of ${siteConfig.name}`,
  at: 'at',
  employerFocus: 'Fully reusable rockets',
} as const

export const tickerPhrases = [
  siteConfig.author.employerName,
  siteConfig.author.location,
  'AI infrastructure',
  'Robotics',
  'Sailing',
  'Rockets',
]
