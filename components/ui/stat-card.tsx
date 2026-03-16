import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export function StatCard({ value, label, className }: StatCardProps) {
  return (
    <div className={cn("flex flex-col items-center gap-2 py-5", className)}>
      <span className="text-2xl font-bold text-blue-400 md:text-3xl">{value}</span>
      <span className="font-mono text-[10px] tracking-[0.15em] text-zinc-500 uppercase">
        {label}
      </span>
    </div>
  );
}
