interface ProjectTagListProps {
  tags: string[];
}

export function ProjectTagList({ tags }: ProjectTagListProps) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-card-border/80 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
