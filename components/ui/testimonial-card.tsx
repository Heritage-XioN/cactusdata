import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  quote: string;
  authorName: string;
  authorRole: string;
  authorHref?: string;
  className?: string;
}

export function TestimonialCard({
  quote,
  authorName,
  authorRole,
  authorHref,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-xl border border-white/10 bg-zinc-900/60 p-5",
        className
      )}
    >
      <p className="mb-6 text-sm leading-relaxed text-zinc-300">
        &ldquo;{quote}&rdquo;
      </p>
      <div>
        {authorHref ? (
          <a
            href={authorHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
          >
            {authorName}
          </a>
        ) : (
          <span className="text-sm font-semibold text-blue-400">
            {authorName}
          </span>
        )}
        <p className="mt-0.5 font-mono text-xs text-zinc-500">{authorRole}</p>
      </div>
    </div>
  );
}
