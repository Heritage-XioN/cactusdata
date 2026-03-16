import { SectionHeading } from "@/components/ui/section-heading";
import { StatCard } from "@/components/ui/stat-card";

const stats = [
  { value: "$4B+", label: "Protocol Volume Driven" },
  { value: "$1B+", label: "Rewards Distributed" },
  { value: "300K+", label: "Users Impacted" },
  { value: "5000+", label: "SQL Queries Written" },
];

export function AboutSection() {
  return (
    <section id="about" className="px-4 pt-16 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Heading + divider */}
        <SectionHeading number="03" title="About" />
        <div className="mt-3 border-t border-white/10" />

        {/* Bio paragraph */}
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-zinc-400 md:text-lg md:leading-8">
          Data scientist specializing in on-chain analytics with 4+ years of
          experience across DeFi, NFT marketplaces, prediction markets, and
          gaming protocols. My work has driven over $4 billion in protocol
          volume, designed systems distributing $1 billion+ in rewards to
          300,000+ wallets, and modeled liquidity pools reaching $25M+ TVL.
          Known in the space for building the go-to prediction markets
          dashboards on Dune Analytics.
        </p>

        {/* Stats bar */}
        <div className="mt-10 grid grid-cols-2 divide-x divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-zinc-900/60 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
