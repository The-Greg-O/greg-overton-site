import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from '@/components/sections/hero'
import { siteConfig } from '@/lib/constants'
import { currentRole } from '@/data/roles'

describe('Hero', () => {
  it('shows the current role, portrait and tagline', () => {
    const { getByRole, getByText } = render(<Hero />)
    expect(getByRole('heading', { level: 1 })).toHaveTextContent(siteConfig.name)
    expect(getByRole('img')).toHaveAccessibleName(/Greg Overton/)
    expect(getByText(currentRole.title, { exact: false })).toBeVisible()
    expect(getByText(siteConfig.tagline)).toBeVisible()
  })

  it('links to the employer followed by both social profiles', () => {
    const { author } = siteConfig
    const { getAllByRole } = render(<Hero />)
    const links = getAllByRole('link')
    expect(links).toHaveLength(3)
    expect(links[0]).toHaveAccessibleName(author.employerName)
    expect(links[0]).toHaveAttribute('href', author.employerUrl)
    expect(links[1]).toHaveAccessibleName('LinkedIn')
    expect(links[1]).toHaveAttribute('href', author.linkedin)
    expect(links[2]).toHaveAccessibleName('GitHub')
    expect(links[2]).toHaveAttribute('href', author.github)
  })
})
