import type { Project } from '@/data/projects'

interface ProjectCardProps {
  category: string
  project: Project
  grouped: boolean
}

export function ProjectCard({ category, project, grouped }: ProjectCardProps) {
  const Heading = grouped ? 'h4' : 'h3'

  return (
    <li className="frame project relative p-3 md:p-gutter">
      <div className="project-meta" data-grouped={grouped}>
        <span className="category label">{category}</span>
        {project.note && <span className="label text-muted">{project.note}</span>}
        {project.url && (
          <span className="font-mono text-lg" aria-hidden>
            ↗
          </span>
        )}
      </div>
      <Heading className="display text-2xl md:text-card">
        {project.url ? (
          <a
            href={project.url}
            className="after:absolute after:inset-0 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.name}
          </a>
        ) : (
          project.name
        )}
      </Heading>
      <p className="mt-1 text-copy leading-normal text-muted md:mt-2">{project.description}</p>
    </li>
  )
}
