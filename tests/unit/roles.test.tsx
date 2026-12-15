import { render, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { GET } from '@/app/llms.txt/route'
import { Career } from '@/components/sections/career'
import { Now } from '@/components/sections/now'
import { currentRole, priorRoles } from '@/data/roles'

describe('role sections', () => {
  it('separates each numbered module at the first colon', () => {
    const { getAllByRole } = render(<Now />)
    const modules = getAllByRole('listitem')
    expect(modules).toHaveLength(currentRole.highlights.length)
    modules.forEach((module, index) => {
      const [label, ...body] = currentRole.highlights[index]?.split(':') ?? []
      expect(within(module).getByRole('heading', { level: 4 })).toHaveTextContent(
        `${String(index + 1).padStart(2, '0')} // ${String(label)}`
      )
      const text = body.join(':').trim()
      expect(text).toMatch(/^[A-Z]/)
      expect(module).toHaveTextContent(text)
    })
  })

  it('shows one Butlr tenure with the progression and four research highlights', () => {
    const { getByText } = render(<Career />)
    const company = getByText('Butlr Technologies')
    const role = company.closest('details')
    expect(role).toHaveTextContent('Head of Research Engineering')
    expect(role).toHaveTextContent('Nov 2022 — Jul 2026')
    expect(role).toHaveTextContent('Joined as Field Applications Engineer in 2022')
    expect(role?.querySelectorAll('li')).toHaveLength(4)
  })

  it('lists the full Butlr tenure once in llms.txt', async () => {
    const lines = (await GET().text()).split('\n')
    expect(lines.filter((line) => line.includes('Butlr Technologies'))).toEqual([
      '- Head of Research Engineering — Butlr Technologies (Nov 2022 — Jul 2026)',
    ])
  })

  it('keeps every prior role expandable and the current role visible', () => {
    const { getByText, container } = render(<Career />)
    expect(getByText(currentRole.title)).toBeVisible()
    expect(container.querySelectorAll('details')).toHaveLength(priorRoles.length)
    for (const role of priorRoles) {
      expect(getByText(role.title).closest('summary')).toBeVisible()
    }
  })
})
