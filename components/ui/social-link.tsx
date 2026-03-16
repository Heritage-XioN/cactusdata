import Link from "next/link";
import { cn } from "@/lib/utils";

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  className?: string;
}

export function SocialLink({ href, icon, label, className }: SocialLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "flex items-center justify-center rounded-md p-1.5 text-zinc-400 transition-colors hover:text-white",
        className
      )}
    >
      {icon}
    </Link>
  );
}
