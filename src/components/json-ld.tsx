import { siteConfig } from '@/lib/constants'
import { currentRole, education } from '@/data/roles'

const [addressLocality, addressRegion] = siteConfig.author.location
  .split(',')
  .map((part) => part.trim())

export const personWebsiteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteConfig.url}/#person`,
      name: siteConfig.author.name,
      jobTitle: currentRole.title,
      description: siteConfig.description,
      url: siteConfig.url,
      worksFor: {
        '@type': 'Organization',
        name: siteConfig.author.employerName,
        url: siteConfig.author.employerUrl,
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality,
        addressRegion,
        addressCountry: 'US',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: education.school,
      },
      knowsAbout: siteConfig.author.topics,
      sameAs: [siteConfig.author.github, siteConfig.author.linkedin],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: 'en-US',
      publisher: { '@id': `${siteConfig.url}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteConfig.url}/#profilepage`,
      url: `${siteConfig.url}/`,
      name: `${siteConfig.name} — ${currentRole.title}`,
      isPartOf: { '@id': `${siteConfig.url}/#website` },
      mainEntity: { '@id': `${siteConfig.url}/#person` },
      dateModified: siteConfig.lastUpdated,
      inLanguage: 'en-US',
    },
  ],
}

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personWebsiteGraph) }}
    />
  )
}
