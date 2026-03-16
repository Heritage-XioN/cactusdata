import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  title: string;
  company: string;
  companyHref?: string;
  dateRange: string;
  description: string;
  className?: string;
}

export function ExperienceCard({
  title,
  company,
  companyHref,
  dateRange,
  description,
  className,
}: ExperienceCardProps) {
  return (
    <div
      className={cn(
        "border-l-2 border-blue-500/60 py-4 pl-5",
        className
      )}
    >
      {/* Title + Date */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-bold text-white">{title}</h3>
        <span className="shrink-0 font-mono text-xs text-zinc-500">
          {dateRange}
        </span>
      </div>

      {/* Company */}
      {companyHref ? (
        <a
          href={companyHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-block text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
        >
          {company}
        </a>
      ) : (
        <span className="mt-1 inline-block text-sm font-medium text-blue-400">
          {company}
        </span>
      )}

      {/* Description */}
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
        {description}
      </p>
    </div>
  );
}
