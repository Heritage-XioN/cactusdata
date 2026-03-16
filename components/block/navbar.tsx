import Image from "next/image";
import Link from "next/link";
import { FaXTwitter, FaDiscord } from "react-icons/fa6";
import { Send } from "lucide-react";
import { NavLink } from "@/components/ui/nav-link";
import { SocialLink } from "@/components/ui/social-link";

const navLinks = [
  { href: "#clients", label: "Clients" },
  { href: "#press", label: "Press" },
  { href: "#about", label: "About" },
  { href: "#dashboards", label: "Dashboards" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://x.com", icon: <FaXTwitter className="size-4" />, label: "X (Twitter)" },
  { href: "https://t.me", icon: <Send className="size-4" />, label: "Telegram" },
  { href: "https://discord.gg", icon: <FaDiscord className="size-4" />, label: "Discord" },
];

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/avatar.png"
            alt="cactusdata logo"
            width={28}
            height={28}
            className="rounded-full"
          />
          <span className="text-sm font-semibold text-white">cactusdata</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-1">
          {socialLinks.map((link) => (
            <SocialLink
              key={link.label}
              href={link.href}
              icon={link.icon}
              label={link.label}
            />
          ))}
        </div>
      </div>

      {/* Mobile Nav Links */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-white/5 px-4 py-2 md:hidden">
        {navLinks.map((link, index) => (
          <span key={link.href} className="flex items-center gap-4">
            <NavLink href={link.href} className="text-xs">
              {link.label}
            </NavLink>
            {index < navLinks.length - 1 && (
              <span className="text-zinc-700">|</span>
            )}
          </span>
        ))}
      </div>
    </nav>
  );
}
