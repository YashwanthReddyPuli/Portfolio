interface ProjectTechnologyListProps {
  technologies: string[];
}

export function ProjectTechnologyList({ technologies }: ProjectTechnologyListProps) {
  return (
    <ul
      aria-label="Technologies used"
      className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[var(--color-text-muted)]"
    >
      {technologies.slice(0, 5).map((tech, idx) => (
        <li key={tech} className="inline-flex items-center gap-2.5">
          {idx > 0 && (
            <span className="text-[var(--color-border)]" aria-hidden="true">
              ·
            </span>
          )}
          <span className="transition-colors duration-[var(--duration-micro)] hover:text-[var(--color-text)]">
            {tech}
          </span>
        </li>
      ))}
    </ul>
  );
}
