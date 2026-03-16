import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative px-4 pt-12 pb-16 sm:px-6 md:pt-16 md:pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">
        {/* Left Column — Profile Info */}
        <div className="flex flex-col items-start">
          {/* Avatar */}
          <div className="mb-5 size-20 overflow-hidden rounded-full border border-white/10 md:size-24">
            <Image
              src="/avatar.png"
              alt="cactusdata profile"
              width={96}
              height={96}
              className="size-full object-cover"
            />
          </div>

          {/* Name */}
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            cactusdata
          </h1>

          {/* Known For Label */}
          <p className="mb-4 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">
            Known For
          </p>

          {/* Tags / Buttons */}
          <div className="flex flex-col gap-3">
            <Button
              className="h-10 rounded-lg bg-blue-600 px-6 text-sm font-medium text-white hover:bg-blue-700"
            >
              Prediction Markets Dashboard
            </Button>
            <Button
              variant="outline"
              className="h-10 rounded-lg border-zinc-700 bg-transparent px-6 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:bg-zinc-800/50 hover:text-white"
            >
              PaymentScan
            </Button>
          </div>
        </div>

        {/* Right Column — Code Card */}
        <div className="hidden lg:block">
          <CodeCard />
        </div>
      </div>
    </section>
  );
}

function CodeCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900/70">
      {/* Title Bar */}
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-zinc-600" />
          <span className="size-3 rounded-full bg-zinc-600" />
          <span className="size-3 rounded-full bg-zinc-600" />
        </div>
        <span className="font-mono text-xs text-zinc-500">cactusdata.sql</span>
      </div>

      {/* Code Content */}
      <div className="space-y-1.5 p-5 font-mono text-sm leading-relaxed md:p-6">
        <CodeLine>
          <Keyword>Data</Keyword> scientist, <Green>4+</Green> years in{" "}
          <Strikethrough>Crypto</Strikethrough> &amp; on-chain analytics
        </CodeLine>
        <CodeLine>
          Built the go to prediction market dashboards on{" "}
          <StringLit>&apos;Dune&apos;</StringLit>
        </CodeLine>
        <CodeLine>
          Co-founded <StringLit>&apos;PaymentScan&apos;</StringLit> for crypto
          card analytics
        </CodeLine>
        <CodeLine>
          Drove <Green>$4B+</Green> protocol volume,{" "}
          <Green>$1B+</Green> rewards distributed
        </CodeLine>
        <CodeLine>
          Over <Yellow>5000</Yellow> SQL queries
        </CodeLine>
        <CodeLine>
          Featured in <StringLit>&apos;NYT&apos;</StringLit>,{" "}
          <StringLit>&apos;Bloomberg&apos;</StringLit>,{" "}
          <StringLit>&apos;a16z&apos;</StringLit>,{" "}
          <StringLit>&apos;FT&apos;</StringLit>,{" "}
          <StringLit>&apos;ESPN&apos;</StringLit>
        </CodeLine>
      </div>
    </div>
  );
}

/* Syntax highlighting helper components */
function CodeLine({ children }: { children: React.ReactNode }) {
  return <p className="text-zinc-400">{children}</p>;
}

function Keyword({ children }: { children: React.ReactNode }) {
  return <span className="text-red-400">{children}</span>;
}

function Green({ children }: { children: React.ReactNode }) {
  return <span className="text-emerald-400">{children}</span>;
}

function Yellow({ children }: { children: React.ReactNode }) {
  return <span className="text-yellow-400">{children}</span>;
}

function StringLit({ children }: { children: React.ReactNode }) {
  return <span className="text-sky-400">{children}</span>;
}

function Strikethrough({ children }: { children: React.ReactNode }) {
  return <span className="text-zinc-500 line-through">{children}</span>;
}
