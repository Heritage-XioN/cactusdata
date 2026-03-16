import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  title: string;
  className?: string;
}

export function SectionHeading({ number, title, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="font-mono text-sm text-blue-500">{number}</span>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
    </div>
  );
}
