import { ExperienceCard } from "@/components/ui/experience-card";

const experiences = [
  {
    title: "Co-founder",
    company: "PaymentScan",
    companyHref: "#",
    dateRange: "2025 - Present",
    description:
      "Building real-time analytics products for crypto payments. Full-stack development across backend, frontend, and indexing infrastructure.",
  },
  {
    title: "Contract Data Analyst",
    company: "Artemis Analytics",
    companyHref: "#",
    dateRange: "Nov 2025 - Present",
    description:
      "Protocol onboarding and metrics validation. Building analytics infrastructure for cross-chain data.",
  },
  {
    title: "Data Scientist",
    company: "",
    dateRange: "2022 - 2025",
    description:
      "Led data initiatives at NFT marketplaces, gaming protocols, DeFi platforms, and prediction markets. Built analytics infrastructure driving billions in volume. Designed tokenomics and reward systems at scale. Modeled and stress-tested liquidity pools. Created dashboards used by protocols, traders, and researchers industry-wide. Some exposure to smart contract development (Rust, Solidity).",
  },
];

export function ExperienceSection() {
  return (
    <section className="px-4 pt-16 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-2xl font-bold text-white">Experience</h2>

        <div className="flex flex-col gap-2">
          {experiences.map((exp) => (
            <ExperienceCard
              key={exp.title}
              title={exp.title}
              company={exp.company}
              companyHref={exp.companyHref}
              dateRange={exp.dateRange}
              description={exp.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
