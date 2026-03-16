import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";

const testimonials = [
  {
    quote:
      "The dashboard GOAT. Built all top and most complete prediction market dune dashboards out there.",
    authorName: "Ultra",
    authorRole: "Growth at Kalshi",
    authorHref: "#",
  },
  {
    quote: "The best third party data analyst on prediction markets.",
    authorName: "Primo Data",
    authorRole: "Data at Polymarket",
    authorHref: "#",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-4 pt-16 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="05" title="Testimonials" />
        <div className="mt-3 border-t border-white/10" />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard
              key={t.authorName}
              quote={t.quote}
              authorName={t.authorName}
              authorRole={t.authorRole}
              authorHref={t.authorHref}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
