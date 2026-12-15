import { siteConfig } from '@/lib/constants'

export interface Role {
  title: string
  company: string
  companyUrl?: string
  period: string
  summary?: string
  highlights?: string[]
}

export const currentRole = {
  title: 'Sr AI Infrastructure Engineer',
  company: siteConfig.author.employerName,
  companyUrl: siteConfig.author.employerUrl,
  period: 'Jul 2026 — present',
  summary:
    'I guide Stoke Space’s adoption of AI and the strategic decisions that come with it: the infrastructure, tooling, and know-how that put AI to work across a company building fully reusable rockets.',
  highlights: [
    'Enablement: Help engineers and teams across Stoke use AI tools well, so early experiments become everyday practice.',
    'Tooling: Build and run the AI infrastructure behind that work, including MCP servers, plugins, and agent harnesses that connect models to Stoke’s systems and data.',
    'Frontier applications: Explore what comes next, from physical AI to large agent swarms and agentic data analytics.',
  ],
} satisfies Role

export const currentModules = currentRole.highlights.map((highlight, index) => {
  const separator = highlight.indexOf(':')
  if (separator < 1) throw new Error('Current role highlights need a label before the colon')
  const number = String(index + 1).padStart(2, '0')
  return {
    label: `${number} // ${highlight.slice(0, separator)}`,
    body: highlight.slice(separator + 1).trim(),
  }
})

export const priorRoles: Role[] = [
  {
    title: 'Head of Research Engineering',
    company: 'Butlr Technologies',
    companyUrl: 'https://butlr.com',
    period: 'Nov 2022 — Jul 2026',
    summary:
      'Joined as Field Applications Engineer in 2022 and grew into leading Butlr’s research engineering function, owning the path from concept through production across edge systems, data infrastructure, ML, and AI-native operations.',
    highlights: [
      'Architected the edge-to-cloud ingest rearchitecture (MQTT-based, durable buffering, per-tenant routing) for reliability at fleet scale.',
      'Built AI-native operational systems, including agentic tooling, persistent Slack-based diagnostic agents, and Butlr\u2019s open-source MCP server.',
      'Led the Rust-based reimplementation of core sensing and detection algorithms for performance and reliability.',
      'Prototyped and evaluated emerging technologies, turning exploratory research into production systems once scale, cost, and business impact were proven.',
    ],
  },
  {
    title: 'Solutions Engineering Specialist II, Cortex',
    company: 'Palo Alto Networks',
    companyUrl: 'https://paloaltonetworks.com',
    period: 'Mar 2021 — Nov 2022',
    highlights: [
      'Technical lead for a $49M endpoint security + SOC delivery contract spanning state C-level leadership and hundreds of constituent organizations.',
      'Architected Atlassian Confluence information flows adopted by all 12k PANW employees.',
      'Represented the company as presenter and technical session leader at industry events.',
    ],
  },
  {
    title: 'Security Solutions Engineer, Vulnerability Management',
    company: 'Rapid7',
    companyUrl: 'https://rapid7.com',
    period: 'Aug 2018 — Mar 2021',
    highlights: [
      '81% POC win rate against primary competitors; closed 176 new logos; 163% attainment against OKRs.',
      'Presenter at CISO Seattle, Black Hat, DEF CON, and eight Rapid7 Customer Roadshows.',
    ],
  },
  {
    title: 'Cyberspace Operations & Program Management',
    company: 'United States Air Force',
    period: '2013 — 2018',
    summary:
      'Four roles across five years — cyber operations, space operations, and S&T program management.',
    highlights: [
      'Weapons & Tactics and Attack Crew Commander, 91st Cyberspace Operations Squadron — led a cross-functional team of 11 designing and deploying the Air Force\u2019s top-requested cyber attack weapon suite globally.',
      'Section Chief, Nuclear Detonation Detection — managed the NUDET payload for a 34-satellite fleet including GPS Block III.',
      'S&T Portfolio Manager, F-35 Joint Program Office — $45M portfolio spanning 16 cutting-edge manufacturing, software, and production programs.',
    ],
  },
]

export const education = {
  school: 'Worcester Polytechnic Institute',
  degrees: ['B.S. Robotics Engineering, 2013', 'M.S. Manufacturing Engineering, 2013'],
}
