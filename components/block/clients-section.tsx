import { Gem, BarChart3 } from "lucide-react";
import { ClientCard } from "@/components/ui/client-card";
import { SectionHeading } from "@/components/ui/section-heading";

/* Simple styled logo components for clients that don't have standard icons */
function KalshiLogo() {
  return (
    <span className="text-xl font-bold tracking-tight text-zinc-400">K</span>
  );
}

function O1Logo() {
  return (
    <div className="flex items-center justify-center rounded-md border border-zinc-600 px-1.5 py-0.5">
      <span className="font-mono text-base font-bold text-zinc-300">o1</span>
    </div>
  );
}

function PremiaLogo() {
  return <Gem className="size-6 text-blue-500" />;
}

function ArtemisLogo() {
  return (
    <div className="flex items-center justify-center rounded-lg bg-purple-600 p-1.5">
      <BarChart3 className="size-4 text-white" />
    </div>
  );
}

const clients = [
  {
    name: "Kalshi",
    category: "Prediction Market",
    icon: <KalshiLogo />,
  },
  {
    name: "Premia",
    category: "Options Protocol",
    icon: <PremiaLogo />,
  },
  {
    name: "o1.exchange",
    category: "Trading Terminal",
    icon: <O1Logo />,
  },
  {
    name: "Artemis",
    category: "Analytics",
    icon: <ArtemisLogo />,
  },
];

export function ClientsSection() {
  return (
    <section className="border-t border-white/5 px-4 pt-10 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="01" title="Clients" className="mb-8" />

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 lg:grid-cols-4">
          {clients.map((client) => (
            <ClientCard
              key={client.name}
              name={client.name}
              category={client.category}
              icon={client.icon}
              className="rounded-none border-0 bg-zinc-900/80"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
