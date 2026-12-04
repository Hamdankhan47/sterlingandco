import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { ConsultationCta } from "@/components/public/cta";
import { GradientArrowUpRight } from "@/components/ui/gradient-arrow-up-right";
import { serviceCategories } from "@/lib/content";

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our Services" title="Accounting and business support, organised around your needs." description="Explore our principal service categories and the named areas within each category." />
      <section className="section-space">
        <div className="container-shell">
          <ol className="grid gap-x-10 md:grid-cols-2 xl:grid-cols-3">
            {serviceCategories.map((service, index) => (
              <li key={service.slug} className="min-w-0">
                <Link
                  href={`/services/${service.slug}`}
                  className="group grid h-full grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-x-3 border-t border-border py-6 transition-colors hover:border-accent-strong focus-visible:border-accent-strong"
                >
                  <span className="pt-1 font-mono text-xs text-accent-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-2xl leading-tight">{service.name}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.items.map((item) => (
                        <li key={item} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <GradientArrowUpRight className="mt-1 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
