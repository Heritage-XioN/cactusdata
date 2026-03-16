import { cn } from "@/lib/utils";

interface SkillColumnProps {
  category: string;
  items: string[];
  className?: string;
}

export function SkillColumn({ category, items, className }: SkillColumnProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h3 className="font-mono text-[10px] tracking-[0.15em] text-zinc-500 uppercase">
        {category}
      </h3>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="text-sm text-zinc-300">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
