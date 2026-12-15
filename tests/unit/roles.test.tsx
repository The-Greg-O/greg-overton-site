import { render, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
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
      expect(module).toHaveTextContent(body.join(':').trim())
    })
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
