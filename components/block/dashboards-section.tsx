import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

export function DashboardsSection() {
  return (
    <section id="dashboards" className="px-4 pt-16 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Heading row */}
        <div className="flex items-baseline justify-between">
          <SectionHeading number="04" title="Dashboards" />
          <a
            href="https://dune.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-300"
          >
            View all on Dune
          </a>
        </div>
        <div className="mt-3 border-t border-white/10" />

        {/* Accordion items using native details/summary */}
        <div className="mt-6 flex flex-col gap-2">
          <AccordionItem title="Prediction Markets">
            <ul className="flex flex-col gap-2 pl-4 text-sm text-zinc-400">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Polymarket Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Kalshi Analytics
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Prediction Market Overview
                </a>
              </li>
            </ul>
          </AccordionItem>

          <AccordionItem title="Other Dashboards">
            <ul className="flex flex-col gap-2 pl-4 text-sm text-zinc-400">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  DeFi Protocol Analytics
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  NFT Marketplace Metrics
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Gaming Protocol Stats
                </a>
              </li>
            </ul>
          </AccordionItem>
        </div>
      </div>
    </section>
  );
}

function AccordionItem({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group rounded-lg border border-white/10 bg-zinc-900/60">
      <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
        {title}
        <Plus className="size-4 text-zinc-500 transition-transform group-open:rotate-45" />
      </summary>
      <div className="px-5 pb-4">{children}</div>
    </details>
  );
}
