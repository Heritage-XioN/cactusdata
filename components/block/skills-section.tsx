import { SkillColumn } from "@/components/ui/skill-column";

const skillCategories = [
  {
    category: "Languages",
    items: ["SQL (5+ dialects)", "Python", "TypeScript"],
  },
  {
    category: "Analytics Platforms",
    items: ["Dune Analytics", "Flipside Crypto", "TheGraph", "BigQuery"],
  },
  {
    category: "Blockchain",
    items: ["EVM Chains", "Solana (SVM)", "Aptos", "Stellar / XRPL"],
  },
  {
    category: "Visualization",
    items: ["Looker", "Tableau", "Data Studio"],
  },
];

export function SkillsSection() {
  return (
    <section className="px-4 pt-10 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-xl font-bold text-white">Technical Skills</h2>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
          {skillCategories.map((cat) => (
            <SkillColumn
              key={cat.category}
              category={cat.category}
              items={cat.items}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
