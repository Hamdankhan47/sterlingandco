import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/content";

export function HomeIndustries() {
  return (
    <section className="section-space section-feature">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Industries</p>
            <h2 className="section-heading mt-5">
              Business context matters.
            </h2>
          </div>
          <div>
            <p className="max-w-prose leading-relaxed text-muted-foreground">
              We support businesses across the UK. These industry pages use
              Companies House section-level classifications and do not claim
              specialist experience.
            </p>
            <ol className="mt-7 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
              {industries.map((industry) => (
                <li key={industry.slug} className="min-w-0">
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="group grid min-h-20 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 border-t border-border py-4 transition-colors hover:border-accent-strong focus-visible:border-accent-strong"
                  >
                    <span className="font-display text-2xl text-accent-strong">{industry.sic}</span>
                    <span className="text-sm font-medium leading-snug">{industry.name}</span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong" />
                  </Link>
                </li>
              ))}
            </ol>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-strong"
            >
              Discuss your requirements <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
