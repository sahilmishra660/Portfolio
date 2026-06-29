import { cn } from "../lib/utils";

interface TimelineItemProps {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights?: string[];
  className?: string;
}

export function TimelineItem({
  role,
  company,
  period,
  description,
  highlights,
  className,
}: TimelineItemProps) {
  return (
    <div className={cn("relative pl-8 sm:pl-10", className)}>
      <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
      <div className="absolute left-[5px] top-6 bottom-0 w-px bg-border" />
      <div className="pb-2">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {role}
          </h3>
          <span className="text-sm font-medium text-primary">{period}</span>
        </div>
        <p className="text-sm font-medium text-muted-foreground">{company}</p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {highlights && highlights.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
