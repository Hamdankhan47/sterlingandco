import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { ConsultationCta } from "@/components/public/cta";
import { GradientArrowUpRight } from "@/components/ui/gradient-arrow-up-right";
import { industries } from "@/lib/content";

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Support shaped around business context." description="Explore the Companies House section-level industries represented by Sterling & CO." />
      <section className="section-space">
        <div className="container-shell">
          <ol className="grid gap-x-10 sm:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry) => (
              <li key={industry.slug} className="min-w-0">
                <Link href={`/industries/${industry.slug}`} className="group grid h-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-start gap-3 border-t border-border py-6 transition-colors hover:border-accent-strong focus-visible:border-accent-strong">
                  <span className="font-display text-2xl text-accent-strong">{industry.sic}</span>
                  <div>
                    <h2 className="font-display text-xl leading-tight">{industry.name}</h2>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{industry.description}</span>
                  </div>
                  <GradientArrowUpRight className="mt-1 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-muted-foreground">
            These are section-level classifications, not verified detailed five-digit SIC codes.
          </p>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
