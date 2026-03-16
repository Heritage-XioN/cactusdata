import { cn } from "@/lib/utils";

interface ClientCardProps {
  name: string;
  category: string;
  icon: React.ReactNode;
  className?: string;
}

export function ClientCard({ name, category, icon, className }: ClientCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-lg bg-zinc-900/50 px-4 py-6",
        className
      )}
    >
      <div className="mb-1 flex size-10 items-center justify-center">
        {icon}
      </div>
      <span className="text-sm font-medium text-white">{name}</span>
      <span className="font-mono text-[10px] tracking-[0.15em] text-zinc-500 uppercase">
        {category}
      </span>
    </div>
  );
}
