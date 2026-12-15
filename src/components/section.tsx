import type { ReactNode } from 'react'
import { labels, sections, type SectionId } from '@/lib/constants'

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const section = sections.find((section) => section.id === id)
  if (!section) throw new Error(`Missing section: ${id}`)

  return (
    <section id={id} aria-labelledby={section.heading}>
      <div className="mb-gutter flex items-center gap-inset">
        <h2 id={section.heading} className="display text-4xl md:text-section">
          {section.label}
        </h2>
        {id === 'now' && (
          <span className="label rounded-full border border-acid px-3 py-1 text-acid">
            {labels.current}
          </span>
        )}
      </div>
      {children}
    </section>
  )
}
