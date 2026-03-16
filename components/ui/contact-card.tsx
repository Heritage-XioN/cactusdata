import { cn } from "@/lib/utils";

interface ContactCardProps {
  icon: React.ReactNode;
  platformLabel: string;
  handle: string;
  href?: string;
  className?: string;
}

export function ContactCard({
  icon,
  platformLabel,
  handle,
  href,
  className,
}: ContactCardProps) {
  const content = (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border border-white/10 bg-zinc-900/60 px-4 py-3",
        href && "transition-colors hover:border-white/20 hover:bg-zinc-800/60",
        className
      )}
    >
      <div className="flex size-8 shrink-0 items-center justify-center text-zinc-400">
        {icon}
      </div>
      <div>
        <p className="text-[11px] text-zinc-500">{platformLabel}</p>
        <p className="text-sm font-medium text-white">{handle}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return content;
}
